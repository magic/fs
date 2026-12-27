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
export declare const getFiles: (
  dir: string,
  options?:
    | number
    | {
        minDepth?: number
        maxDepth?: number
        depth?: number | false
        extension?: string
        ext?: string
        root?: string
      },
) => Promise<string[]>
