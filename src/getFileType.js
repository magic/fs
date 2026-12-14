import path from 'node:path'

/**
 *
 * @param {string} name
 * @returns {string}
 */
/*
 * The extension, or 'txt' when there is none.
 *
 * The old check was `!name.includes('.')`, which read "has a dot" as "has an
 * extension": a dotfile ('.gitignore', extname '' ) and a trailing dot ('a.b.',
 * extname '.') both have one and returned '' — an empty file type that then
 * missed the mime lookup and came back as text/plain by accident.
 */
export const getFileType = name => {
  if (!name) {
    return 'txt'
  }

  return path.extname(name).slice(1) || 'txt'
}
