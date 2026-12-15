import path from 'path'

import { tryCatch } from '@magic/test'

import fs from '../src/index.js'

const tmpRootDir = path.join(process.cwd(), 'deep')
const tmpDir = path.join(tmpRootDir, 'dir', 'structure')

const before = () => {
  return async () => {
    await fs.rmrf(tmpRootDir)
  }
}

/*
 * A parent component that is a FILE. The errno has to survive the wrap:
 * error(err) overwrites `code` with its own name, so every failure arrived as
 * E_UNKNOWN and `err.code === 'ENOTDIR'` never matched.
 */
const fileAsParent = path.join(process.cwd(), 'deep-mkdirp-file', 'iamafile.txt')

export default [
  {
    fn: async () => {
      await fs.rmrf(path.join(process.cwd(), 'deep-mkdirp-file'))
      await fs.mkdirp(path.dirname(fileAsParent))
      await fs.writeFile(fileAsParent, 'x')

      try {
        await fs.mkdirp(path.join(fileAsParent, 'deeper'))
        return 'no error'
      } catch (e) {
        return e.code
      } finally {
        await fs.rmrf(path.join(process.cwd(), 'deep-mkdirp-file'))
      }
    },
    expect: 'ENOTDIR',
    info: 'mkdirp keeps the ENOTDIR errno when a parent is a file',
  },
  {
    fn: tryCatch(fs.mkdirp),
    expect: t => t.name === 'E_ARG_EMPTY',
    info: 'throws E_ARG_EMPTY error when no arguments provided',
  },
  {
    fn: tryCatch(fs.mkdirp, ''),
    expect: t => t.name === 'E_ARG_EMPTY',
    info: 'throws E_ARG_EMPTY error when empty string provided',
  },
  {
    fn: tryCatch(fs.mkdirp, 23),
    expect: t => t.name === 'E_ARG_TYPE',
    info: 'throws E_ARG_TYPE error when numeric argument provided instead of string',
  },
  {
    fn: tryCatch(fs.mkdirp, null),
    expect: t => t.name === 'E_ARG_EMPTY',
    info: 'throws E_ARG_EMPTY error when null argument provided',
  },
  {
    fn: tryCatch(fs.mkdirp, undefined),
    expect: t => t.name === 'E_ARG_EMPTY',
    info: 'throws E_ARG_EMPTY error when undefined argument provided',
  },
  {
    fn: tryCatch(fs.mkdirp, { test: true }),
    expect: t => t.name === 'E_ARG_TYPE',
    info: 'throws E_ARG_TYPE error when object argument provided instead of string',
  },
  {
    fn: tryCatch(fs.mkdirp, []),
    expect: t => t.name === 'E_ARG_EMPTY',
    info: 'throws E_ARG_TYPE error when array argument provided instead of string',
  },
  {
    fn: async () => {
      await fs.mkdirp(tmpDir)
      return await fs.exists(tmpDir)
    },
    before,
    expect: true,
    info: 'creates deep directory structure successfully',
  },
  {
    fn: async () => await fs.mkdirp(process.cwd()),
    expect: true,
    info: 'returns true when directory already exists',
  },
  {
    fn: async () => {
      const testDir = path.join(process.cwd(), 'test_single_dir')
      await fs.rmrf(testDir)
      const result = await fs.mkdirp(testDir)
      const exists = await fs.exists(testDir)
      await fs.rmrf(testDir)
      return result && exists
    },
    expect: true,
    info: 'creates single level directory successfully',
  },
  {
    fn: async () => {
      const relativePath = './relative/deep/path'
      const absolutePath = path.resolve(relativePath)
      await fs.rmrf(absolutePath)
      const result = await fs.mkdirp(relativePath)
      const exists = await fs.exists(absolutePath)
      await fs.rmrf(path.resolve('./relative'))
      return result && exists
    },
    expect: true,
    info: 'handles relative paths correctly by resolving to absolute paths',
  },
  /*
   * recursive mkdir does NOT throw EEXIST for an existing DIRECTORY — but it
   * does when the path exists as a FILE. That branch returns true, it must
   * not blow up.
   */
  {
    fn: async () => {
      const dir = path.join(process.cwd(), '.__test__mkdirp_eexist')
      const file = path.join(dir, 'iamafile.txt')
      await fs.rmrf(dir)
      await fs.mkdirp(dir)
      await fs.writeFile(file, 'x')

      try {
        return await fs.mkdirp(file)
      } finally {
        await fs.rmrf(dir)
      }
    },
    expect: true,
    info: 'returns true when the path exists as a file (EEXIST)',
  },
]
