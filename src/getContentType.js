import error from '@magic/error'
import mimes from '@magic/mime-types'
import is from '@magic/types'

import { getFileType } from './getFileType.js'

const libName = '@magic/fs.getContentType'

/**
 *
 * @param {string} uri
 * @returns {string}
 */
export const getContentType = uri => {
  if (is.empty(uri)) {
    throw error(`${libName}: need uri to be a non-empty string`, 'E_ARG_EMPTY')
  }

  if (!is.string(uri)) {
    throw error(`${libName}: need uri to be a string`, 'E_ARG_TYPE')
  }

  /*
   * Mime types are lowercase by spec and the table is keyed that way, while
   * file extensions are whatever case the file system kept ('A.JS', 'A.JS.MAP').
   */
  const fileType = getFileType(uri).toLowerCase()
  let contentType = 'text/plain'

  const mimeTypes = /** @type {Record<string, string>} */ (mimes)

  if (fileType in mimeTypes) {
    contentType = mimeTypes[fileType]
  }

  return contentType
}
