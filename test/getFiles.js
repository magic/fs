import path from 'path'
// import URL from 'url'

import { is, tryCatch } from '@magic/test'

import fs from '../src/index.js'

const dirName = path.join(process.cwd(), '.__test__')

const fixtureCase = name => `${dirName}files_extension_case_${name}`

/** A fixture dir with mixed-case extensions, torn down after the test. */
const withFixture = (name, files) => async () => {
  const dir = fixtureCase(name)
  await fs.rmrf(dir)
  await fs.mkdirp(dir)
  await Promise.all(files.map(f => fs.writeFile(path.join(dir, f), 'x')))

  return async () => {
    await fs.rmrf(dir)
  }
}

import { createTestDirs } from './.lib/createTestDirs.js'

const expectedFiles = [
  path.join(process.cwd(), '.__test__files_norecurse', 'test.js'),
  path.join(process.cwd(), '.__test__files_norecurse', 'test.md'),
]

const expectedFilesRecursive = [
  path.join(process.cwd(), '.__test__files_recursive', 'test', 'deep', 'test.js'),
  path.join(process.cwd(), '.__test__files_recursive', 'test.js'),
  path.join(process.cwd(), '.__test__files_recursive', 'test.md'),
  path.join(process.cwd(), '.__test__files_recursive', 'test2', 'deep', 'deeper', 'deep.js'),
  path.join(
    process.cwd(),
    '.__test__files_recursive',
    'test2',
    'deep',
    'deeper',
    'evendeeper',
    'deepest.js',
  ),
  path.join(process.cwd(), '.__test__files_recursive', 'test2', 'deep', 'test2.js'),
]

const expectedFilesRecursiveDepth1 = [
  path.join(process.cwd(), '.__test__files_recursive_depth_1', 'test.js'),
  path.join(process.cwd(), '.__test__files_recursive_depth_1', 'test.md'),
]

const expectedFilesRecursiveDepth2 = [
  path.join(process.cwd(), '.__test__files_recursive_depth_2', 'test', 'deep', 'test.js'),
  path.join(process.cwd(), '.__test__files_recursive_depth_2', 'test.js'),
  path.join(process.cwd(), '.__test__files_recursive_depth_2', 'test.md'),
  path.join(process.cwd(), '.__test__files_recursive_depth_2', 'test2', 'deep', 'test2.js'),
]

const expectedFilesRecursiveDepth3 = [
  path.join(process.cwd(), '.__test__files_recursive_depth_3', 'test', 'deep', 'test.js'),
  path.join(process.cwd(), '.__test__files_recursive_depth_3', 'test.js'),
  path.join(process.cwd(), '.__test__files_recursive_depth_3', 'test.md'),
  path.join(
    process.cwd(),
    '.__test__files_recursive_depth_3',
    'test2',
    'deep',
    'deeper',
    'deep.js',
  ),
  path.join(process.cwd(), '.__test__files_recursive_depth_3', 'test2', 'deep', 'test2.js'),
]

const expectedFilesRecursiveDepthMax3Min2 = [
  path.join(process.cwd(), '.__test__files_recursive_depth_3', 'test', 'deep', 'test.js'),
  path.join(
    process.cwd(),
    '.__test__files_recursive_depth_3',
    'test2',
    'deep',
    'deeper',
    'deep.js',
  ),
  path.join(process.cwd(), '.__test__files_recursive_depth_3', 'test2', 'deep', 'test2.js'),
]

const expectedFilesRecursiveDepth3OptionsObject = [
  path.join(
    process.cwd(),
    '.__test__files_recursive_depth_3_options_object',
    'test',
    'deep',
    'test.js',
  ),
  path.join(process.cwd(), '.__test__files_recursive_depth_3_options_object', 'test.js'),
  path.join(process.cwd(), '.__test__files_recursive_depth_3_options_object', 'test.md'),
  path.join(
    process.cwd(),
    '.__test__files_recursive_depth_3_options_object',
    'test2',
    'deep',
    'deeper',
    'deep.js',
  ),
  path.join(
    process.cwd(),
    '.__test__files_recursive_depth_3_options_object',
    'test2',
    'deep',
    'test2.js',
  ),
]

const expectedFilesWithExtensionMd = [
  path.join(process.cwd(), '.__test__files_extension_md', 'test.md'),
]

const expectedFilesWithExtensionJs = [
  path.join(process.cwd(), '.__test__files_extension_js', 'test', 'deep', 'test.js'),
  path.join(process.cwd(), '.__test__files_extension_js', 'test.js'),
  path.join(process.cwd(), '.__test__files_extension_js', 'test2', 'deep', 'deeper', 'deep.js'),
  path.join(
    process.cwd(),
    '.__test__files_extension_js',
    'test2',
    'deep',
    'deeper',
    'evendeeper',
    'deepest.js',
  ),
  path.join(process.cwd(), '.__test__files_extension_js', 'test2', 'deep', 'test2.js'),
]

export default [
  {
    fn: async () => await fs.getFiles(`${dirName}files_recursive`),
    before: createTestDirs('files_recursive'),
    expect: expectedFilesRecursive,
    info: 'finds all files in directory recursively',
  },
  {
    fn: async () => await fs.getFiles(`${dirName}files_norecurse`, { maxDepth: 1 }),
    before: createTestDirs('files_norecurse'),
    expect: expectedFiles,
    info: 'finds all files in directory without recursion using maxDepth option',
  },
  {
    fn: async () => await fs.getFiles(`${dirName}files_recursive_depth_1`, { maxDepth: 1 }),
    before: createTestDirs('files_recursive_depth_1'),
    expect: expectedFilesRecursiveDepth1,
    info: 'finds all files in directory recursively with maxDepth 1',
  },
  {
    fn: async () => await fs.getFiles(`${dirName}files_recursive_depth_2`, { maxDepth: 2 }),
    before: createTestDirs('files_recursive_depth_2'),
    expect: expectedFilesRecursiveDepth2,
    info: 'finds all files in directory recursively with maxDepth 2',
  },
  {
    fn: async () => await fs.getFiles(`${dirName}files_recursive_depth_3`, { maxDepth: 3 }),
    before: createTestDirs('files_recursive_depth_3'),
    expect: expectedFilesRecursiveDepth3,
    info: 'finds all files in directory recursively with maxDepth 3',
  },
  {
    fn: async () =>
      await fs.getFiles(`${dirName}files_recursive_depth_3`, { maxDepth: 3, minDepth: 2 }),
    before: createTestDirs('files_recursive_depth_3'),
    expect: expectedFilesRecursiveDepthMax3Min2,
    info: 'finds all files in directory with maxDepth 3 and minDepth 2',
  },
  {
    fn: async () =>
      await fs.getFiles(`${dirName}files_recursive_depth_3_options_object`, { depth: 3 }),
    before: createTestDirs('files_recursive_depth_3_options_object'),
    expect: expectedFilesRecursiveDepth3OptionsObject,
    info: 'finds all files in directory recursively with depth option object',
  },
  {
    fn: async () => await fs.getFiles(`${dirName}files_extension_md`, { ext: 'md' }),
    before: createTestDirs('files_extension_md'),
    expect: expectedFilesWithExtensionMd,
    info: 'finds all files with md extension using ext option',
  },
  {
    fn: async () => await fs.getFiles(`${dirName}files_extension_js`, { extension: 'js' }),
    before: createTestDirs('files_extension_js'),
    expect: expectedFilesWithExtensionJs,
    info: 'finds all files with js extension using extension option',
  },
  {
    fn: async () => await fs.getFiles(`${dirName}files_depth_numeric`, 2),
    before: createTestDirs('files_depth_numeric'),
    expect: is.array,
    info: 'handles numeric options parameter by setting maxDepth directly',
  },
  {
    fn: async () =>
      await fs.getFiles(`${dirName}files_extension_fallback`, { ext: '.js', extension: false }),
    before: createTestDirs('files_extension_fallback'),
    expect: is.array,
    info: 'uses ext option when extension is false',
  },
  {
    fn: async () => await fs.getFiles(`${dirName}files_root_option`, { root: process.cwd() }),
    before: createTestDirs('files_root_option'),
    expect: is.array,
    info: 'uses provided root option for depth calculations',
  },
  {
    fn: async () => await fs.getFiles(`${dirName}files_no_root`, { root: '' }),
    before: createTestDirs('files_no_root'),
    expect: is.array,
    info: 'defaults root to dir when root is empty',
  },
  {
    fn: async () =>
      await fs.getFiles(`${dirName}files_maxdepth_not_number`, { maxDepth: false, depth: false }),
    before: createTestDirs('files_maxdepth_not_number'),
    expect: is.array,
    info: 'defaults to large maxDepth when maxDepth is not a number',
  },
  {
    fn: async () => await fs.getFiles(`${dirName}files_mindepth_not_number`, { minDepth: false }),
    before: createTestDirs('files_mindepth_not_number'),
    expect: is.array,
    info: 'defaults minDepth to 0 when not a number',
  },
  {
    fn: async () => await fs.getFiles('non_existing_path'),
    expect: is.array,
    info: 'returns empty array if given invalid path',
  },
  {
    fn: tryCatch(fs.getFiles),
    expect: t => t.name === 'E_ARG_EMPTY',
    info: 'throws E_ARG_EMPTY error when no arguments provided',
  },
  {
    fn: tryCatch(fs.getFiles, ''),
    expect: t => t.name === 'E_ARG_EMPTY',
    info: 'throws E_ARG_EMPTY error when empty string provided',
  },
  {
    fn: tryCatch(fs.getFiles, 23),
    expect: t => t.name === 'E_ARG_TYPE',
    info: 'throws E_ARG_TYPE error when numeric argument provided instead of string',
  },
  /*
   * The extension filter compared the PARENT DIRECTORY's relative path, so
   * every filtered call returned [] — which the suite then "passed", because
   * is.deep.equal([1,2], []) compared equal (fixed in @magic/types). These two
   * pin the filter to the file name, and to the file system's own case
   * behaviour: on a case-insensitive volume A.JS and a.js are the same file,
   * so a filter for .js has to find both.
   */
  {
    fn: async () => {
      const files = await fs.getFiles(fixtureCase('one'), { extension: '.js' })
      return files.map(f => path.basename(f)).sort()
    },
    // its own fixture: a `before` hook gives the test a worker of its own, and
    // two workers building (and tearing down) one directory would race
    before: withFixture('one', ['Upper.JS', 'lower.js', 'notes.MD']),
    expect: ['Upper.JS', 'lower.js'],
    info: 'the extension filter matches the file name, ignoring case',
  },
  {
    fn: async () => {
      const files = await fs.getFiles(fixtureCase('two'), { ext: 'md' })
      return files.map(f => path.basename(f))
    },
    before: withFixture('two', ['Upper.JS', 'lower.js', 'notes.MD']),
    expect: ['notes.MD'],
    info: 'a filter for one extension excludes the others (an empty result would have passed before)',
  },
  /*
   * Only ENOENT means "nothing here" → []. Any other errno (here: the path is
   * a FILE, so readdir gives ENOTDIR) must be rethrown, with the code intact.
   */
  {
    fn: tryCatch(fs.getFiles, 'package.json'),
    expect: t => t.code === 'ENOTDIR',
    info: 'rethrows non-ENOENT errors with their code (ENOTDIR for a file path)',
  },
]
