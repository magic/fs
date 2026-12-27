/**
 *
 * @param {typeof import('./getFiles.js').getFiles | typeof import('./getDirectories.js').getDirectories} fn
 * @param {string} dir
 * @param {string} file
 * @param {number | {minDepth?: number, maxDepth?: number, depth?: number | false, extension?: string, ext?: string, root?: string}} [args]
 * @returns {Promise<string | string[] | undefined>}
 */
export declare const getFilePath: (
  fn: typeof import('./getFiles.js').getFiles | typeof import('./getDirectories.js').getDirectories,
  dir: string,
  file: string,
  args?:
    | number
    | {
        minDepth?: number
        maxDepth?: number
        depth?: number | false
        extension?: string
        ext?: string
        root?: string
      },
) => Promise<string | string[] | undefined>
