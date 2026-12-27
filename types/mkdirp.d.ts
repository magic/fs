/**
 *
 * @param {import('node:fs').PathLike} p
 * @param {import('node:fs').MakeDirectoryOptions} opts
 *
 * @returns {Promise<boolean>}
 */
export declare const mkdirp: (
  p: import('node:fs').PathLike,
  opts?: import('node:fs').MakeDirectoryOptions,
) => Promise<boolean>
