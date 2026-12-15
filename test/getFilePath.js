import path from 'path'

import { is, tryCatch } from '@magic/test'

import fs from '../src/index.js'

export default [
  {
    fn: tryCatch(fs.getFilePath),
    expect: t => t.name === 'E_ARG_1_EMPTY',
    info: 'no arguments errors',
  },
  {
    fn: tryCatch(fs.getFilePath, ''),
    expect: t => t.name === 'E_ARG_1_EMPTY',
    info: 'empty first arg errors',
  },
  {
    fn: tryCatch(fs.getFilePath, 2),
    expect: t => t.name === 'E_ARG_1_TYPE',
    info: 'wrong first arg type errors',
  },
  {
    fn: tryCatch(fs.getFilePath, () => {}),
    expect: t => t.name === 'E_ARG_2_EMPTY',
    info: 'empty second arg errors',
  },
  {
    fn: tryCatch(fs.getFilePath, () => {}, 2),
    expect: t => t.name === 'E_ARG_2_TYPE',
    info: 'wrong second arg type errors',
  },
  {
    fn: tryCatch(fs.getFilePath, () => {}, 'test'),
    expect: t => t.name === 'E_ARG_3_EMPTY',
    info: 'empty third arg errors',
  },
  {
    fn: tryCatch(fs.getFilePath, () => {}, 'test', 23),
    expect: t => t.name === 'E_ARG_3_TYPE',
    info: 'wrong third arg type errors',
  },
  {
    fn: async () => await fs.getFilePath(a => a, path.join(process.cwd(), 'test'), 'spec.js'),
    expect: path.join(process.cwd(), 'test', 'spec.js'),
    info: 'can concatenate paths correctly',
  },
  {
    // no entry with that name in dir → undefined, no fn call
    fn: async () => await fs.getFilePath(a => a, 'test', 'no_such_file.js'),
    expect: is.undefined,
    info: 'returns undefined when the file does not exist in dir',
  },
  {
    // the entry is a DIRECTORY → fn gets called with the joined path + args
    fn: async () => await fs.getFilePath(fs.getFiles, path.join(process.cwd(), 'test'), '.lib'),
    expect: [path.join(process.cwd(), 'test', '.lib', 'createTestDirs.js')],
    info: 'calls fn with the joined path when the entry is a directory',
  },
]
