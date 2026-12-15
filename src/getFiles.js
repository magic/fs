import path from 'node:path'

import error from '@magic/error'
import is from '@magic/types'

import { fs } from './fs.js'

const libName = '@magic/fs.getFiles'

/**
 * @param {string} dir
 * @param {number | {minDepth?: number, maxDepth?: number, depth?: number | false, extension?: string, ext?: string, root?: string}} [options]
 *
 * Symlinked DIRECTORIES are neither followed nor listed: the walk uses readdir
 * with file types, which reports a symlink as a symlink — neither a file nor a
 * directory — so it is skipped. Following them would need cycle detection the
 * caller cannot see; the trade is written down here rather than left to be
 * discovered as "my symlinked components are missing".
 * @returns {Promise<string[]>}
 */
export const getFiles = async (dir, options = {}) => {
  if (is.number(options)) {
    options = {
      maxDepth: options,
    }
  }

  let { minDepth = 0, maxDepth = false, extension = false, root } = options

  const { depth = false, ext = false } = options

  if (ext && !extension) {
    extension = ext
  }

  if (!is.number(maxDepth)) {
    maxDepth = is.number(depth) ? depth : 200_000
  }

  if (!is.number(minDepth)) {
    minDepth = 0
  }

  if (is.empty(dir)) {
    throw error(`${libName}: dir: first argument can not be empty.`, 'E_ARG_EMPTY')
  }

  if (!is.string(dir)) {
    throw error(`${libName}: dir: first argument must be a string.`, 'E_ARG_TYPE')
  }

  if (is.undefined(root)) {
    root = dir
  }

  try {
    // Use recursive readdir with file types - single syscall, no per-file stat needed
    const entries = await fs.readdir(dir, { recursive: true, withFileTypes: true })

    return (
      entries
        .filter(entry => {
          // Only files
          if (!entry.isFile()) {
            return false
          }

          // Calculate depth relative to root - based on parent directory, not file name
          const parentPath = path.join(entry.parentPath)
          const relativePath = path.relative(root, parentPath)
          const entryDepth = relativePath.split(path.sep).filter(Boolean).length

          // Filter by maxDepth
          if (entryDepth > maxDepth) {
            return false
          }

          // Filter by minDepth
          if (entryDepth < minDepth) {
            return false
          }

          /*
           * Filter by extension — on the FILE NAME, case-insensitively.
           *
           * This compared the parent directory's relative path, which never
           * ends with `.js`, so every call with an extension filter returned
           * [] — silently, and with tests that "passed" because a deep-equal
           * of [] against a non-empty array compared equal. Case matters too:
           * `extension: '.js'` skipped `A.JS` on a case-insensitive file
           * system, where both names are the same file.
           */
          if (extension && !entry.name.toLowerCase().endsWith(String(extension).toLowerCase())) {
            return false
          }

          return true
        })
        // Use parentPath + name for correct full path with recursive readdir
        .map(entry => path.join(entry.parentPath, entry.name))
    )
  } catch (e) {
    const err = /** @type {Error & { code?: string }} */ (e)
    if (err.code === 'ENOENT') {
      return []
    }

    throw error(err.message, err.code)
  }
}
