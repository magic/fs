/**
 * @param {string | string[]} dir
 * @param {number | false | { root?: string, maxDepth?: number, minDepth?: number, depth?: boolean | number, noRoot?: boolean }} [options]
 * if options is a number, its the max depth of recursion.
 * if it is false, maxDepth is set to 1
 *
 * Symlinked DIRECTORIES are neither followed nor listed: the walk uses readdir
 * with file types, which reports a symlink as a symlink — neither a file nor a
 * directory — so it is skipped. Following them would need cycle detection the
 * caller cannot see; the trade is written down here rather than left to be
 * discovered as "my symlinked components are missing".
 * @returns {Promise<string[]>}
 */
export declare const getDirectories: (
  dir: string | string[],
  options?:
    | number
    | false
    | {
        root?: string
        maxDepth?: number
        minDepth?: number
        depth?: boolean | number
        noRoot?: boolean
      },
) => Promise<string[]>
