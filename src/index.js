import { exists } from './exists.js'
import { fs as fso } from './fs.js'
import { getContentType } from './getContentType.js'
import { getDirectories } from './getDirectories.js'
import { getFilePath } from './getFilePath.js'
import { getFiles } from './getFiles.js'
import { getFileType } from './getFileType.js'
import { mkdirp } from './mkdirp.js'
import { rmrf } from './rmrf.js'

export const fs = /** @type {const} */ ({
  ...fso,
  mkdirp,
  rmrf,
  getFileType,
  getDirectories,
  getFiles,
  exists,
  getContentType,
  getFilePath,
})

export default fs
