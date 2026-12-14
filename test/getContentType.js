import { is, tryCatch } from '@magic/test'
import mimes from '@magic/mime-types'

import { getContentType } from '../src/getContentType.js'

export default [
  ...Object.entries(mimes).map(([ext, type]) => {
    return {
      fn: getContentType(`file.${ext}`),
      expect: type,
    }
  }),
  {
    fn: getContentType('file.unknown'),
    expect: 'text/plain',
    info: 'unknown content returns text/plain',
  },
  /*
   * Extensions keep whatever case the file system kept ('A.JS' on a
   * case-insensitive one); the mime table is keyed lowercase, so the lookup has
   * to fold. Before, an uppercase extension missed the table entirely and
   * every .JS file came back as text/plain.
   */
  {
    fn: getContentType('file.JS'),
    expect: 'text/javascript',
    info: 'an uppercase extension still resolves its mime type',
  },
  {
    fn: getContentType('file.js.map'),
    expect: 'application/json',
    info: 'a compound extension resolves its mime type',
  },
  {
    fn: tryCatch(getContentType),
    expect: is.error,
    info: 'uri has to be set',
  },
  {
    fn: tryCatch(getContentType),
    expect: t => t.name === 'E_ARG_EMPTY',
    info: 'uri has to be non-empty',
  },
  {
    fn: tryCatch(getContentType, 23),
    expect: t => t.name === 'E_ARG_TYPE',
    info: 'uri has to be a string',
  },
]
