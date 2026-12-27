/**
 * Recursively removes a file or directory.
 *
 * @throws {Error} If the argument is invalid, outside cwd, or fs operations fail.
 * @param {string} dir
 * @param {import('node:fs').RmOptions & { dryRun?: boolean }} [rmrfOptions]
 * @returns {Promise<boolean | undefined>}
 */
export declare const rmrf: (
  dir: string,
  rmrfOptions?: import('node:fs').RmOptions & {
    dryRun?: boolean
  },
) => Promise<boolean | undefined>
