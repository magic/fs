import mimes from '@magic/mime-types'
import { is } from '@magic/test'

import { getFileType } from '../src/getFileType.js'

export default [
  {
    fn: Object.entries(mimes).filter(([ext]) => ext !== getFileType(`file.${ext}`)),
    expect: is.empty,
    info: 'getFileType handles all defined contentTypes correctly',
  },
  {
    fn: getFileType('file.unknown'),
    expect: 'unknown',
    info: 'unknown content returns extension',
  },
  {
    fn: getFileType('file'),
    expect: 'txt',
    info: 'file without extension are txt files',
  },
  /*
   * A dot is not an extension. The old check was `!name.includes('.')`, so a
   * dotfile — path.extname('.gitignore') is '' — and a trailing dot both came
   * back as an empty "type" instead of the documented 'txt' fallback.
   */
  {
    fn: getFileType('.gitignore'),
    expect: 'txt',
    info: 'a dotfile has no extension and falls back to txt',
  },
  {
    fn: getFileType('a.b.'),
    expect: 'txt',
    info: 'a trailing dot has no extension and falls back to txt',
  },
  {
    fn: getFileType('.'),
    expect: 'txt',
    info: 'a bare dot is not an extension',
  },
  {
    fn: getFileType('.a.b'),
    expect: 'b',
    info: 'a dotfile with a real extension reports that extension',
  },
  {
    fn: getFileType(undefined),
    expect: 'txt',
    info: 'no name at all falls back to txt',
  },
]
