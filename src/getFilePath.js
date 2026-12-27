import path from 'node:path'

import error from '@magic/error'
import is from '@magic/types'

import { fs } from './fs.js'

const libName = '@magic/fs.getFilePath'

/**
 *
 * @param {typeof import('./getFiles.js').getFiles | typeof import('./getDirectories.js').getDirectories} fn
 * @param {string} dir
 * @param {string} file
 * @param {number | {minDepth?: number, maxDepth?: number, depth?: number | false, extension?: string, ext?: string, root?: string}} [args]
 * @returns {Promise<string | string[] | undefined>}
 */
export const getFilePath = async (fn, dir, file, args = {}) => {
  if (is.empty(fn)) {
    throw error(`${libName}: fn: first argument can not be empty`, 'E_ARG_1_EMPTY')
  }
  if (!is.function(fn)) {
    throw error(`${libName}: fn: first argument must be a function`, 'E_ARG_1_TYPE')
  }

  if (is.empty(dir)) {
    throw error(`${libName}: dir: second argument can not be empty`, 'E_ARG_2_EMPTY')
  }
  if (!is.string(dir)) {
    throw error(`${libName}: dir: second argument must be a string`, 'E_ARG_2_TYPE')
  }

  if (is.empty(file)) {
    throw error(`${libName}: file: third argument can not be empty`, 'E_ARG_3_EMPTY')
  }
  if (!is.string(file)) {
    throw error(`${libName}: file: third argument must be a string`, 'E_ARG_3_TYPE')
  }

  const filePath = path.join(dir, file)

  // Use readdir with withFileTypes - more efficient than stat
  const entries = await fs.readdir(dir, { withFileTypes: true })
  const entry = entries.find(e => e.name === file)

  if (!entry) {
    return undefined
  }

  if (entry.isDirectory()) {
    return await fn(filePath, args)
  } else if (entry.isFile()) {
    return filePath
  }
}
