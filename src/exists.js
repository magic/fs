import { constants } from 'node:fs'

import error from '@magic/error'
import is from '@magic/types'

import { fs } from './fs.js'

const libName = '@magic/fs.exists'

/** @type {(f: import('node:fs').PathLike) => Promise<boolean>} */
export const exists = async f => {
  if (is.empty(f)) {
    throw error(`${libName} expects argument to be non-empty`, 'E_ARG_EMPTY')
  }

  if (!is.string(f)) {
    throw error(`${libName} expects argument to be a string`, 'E_ARG_TYPE')
  }

  try {
    await fs.access(f, constants.F_OK)
    return true
  } catch (e) {
    const err = /** @type {Error & { code: string }} */ (e)
    if (err.code === 'ENOENT') {
      return false
    }

    /*
     * fs errors always carry a code (ENOENT is handled above, everything else
     * — ENOTDIR, EACCES, … — arrives with one), so there is nothing to fall
     * back to. error() maps a missing name to E_UNKNOWN anyway.
     */
    throw error(err.message, err.code)
  }
}
