import path from 'path'

import { is } from '@magic/test'

// test the merged fs object directly — index.js shadows `exists` with the
// standalone helper from exists.js, so this one lives here
import { fs } from '../src/fs.js'

export default [
  {
    fn: async () => await fs.exists(path.join(process.cwd(), 'package.json')),
    expect: true,
    info: 'fs.exists returns true for an existing file',
  },
  {
    fn: async () => await fs.exists(path.join(process.cwd(), '.__no_such_file__')),
    expect: false,
    info: 'fs.exists returns false for a non-existing file',
  },
  {
    fn: async () => await fs.exists(process.cwd()),
    expect: true,
    info: 'fs.exists returns true for an existing directory',
  },
  {
    // the merged object must keep the node:fs promises api reachable
    fn: async () => is.function(fs.readdir) && is.function(fs.readFile) && is.function(fs.rm),
    expect: true,
    info: 'fs exposes the node:fs promises api',
  },
  {
    fn: async () => is.function(fs.watch) && is.number(fs.constants.F_OK),
    expect: true,
    info: 'fs exposes watch and constants',
  },
]
