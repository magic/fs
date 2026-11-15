import path from 'node:path'

import is from '@magic/types'
import error from '@magic/error'

import { fs } from './fs.js'

const cwd = process.cwd()

const libName = '@magic/fs.rmrf'

/**
 * Recursively removes a file or directory.
 *
 * @throws {Error} If the argument is invalid, outside cwd, or fs operations fail.
 * @param {string} dir
 * @param {import('node:fs').RmOptions & { dryRun?: boolean }} [rmrfOptions]
 * @returns {Promise<boolean | undefined>}
 */
export const rmrf = async (dir, rmrfOptions = {}) => {
  if (is.empty(dir)) {
    throw error(`${libName}: expecting a non-empty argument.`, 'E_DIR_EMPTY')
  }

  if (!is.string(dir)) {
    throw error(`${libName}: expecting a string argument.`, 'E_DIR_TYPE')
  }

  if (!path.isAbsolute(dir)) {
    dir = path.join(cwd, dir)
  }

  if (!dir.startsWith(cwd)) {
    throw error(`${libName} will not work outside the cwd.`, 'E_OUTSIDE_CWD')
  }

  try {
    const { dryRun, ...options } = rmrfOptions

    if (is.undefined(options.recursive)) {
      options.recursive = true
    }

    if (is.undefined(options.force)) {
      options.force = true
    }

    if (!dryRun) {
      await fs.rm(dir, options)
    }
    return true
  } catch (e) {
    const err = /** @type {Error & { code?: string}} */ (e)

    if (err.code === 'ENOENT') {
      return true
    }

    throw error(err)
  }
}
