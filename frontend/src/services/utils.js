/**
 * @param {string} name
 */
export function resolveTokenName(name) {
  return name.replace(/^var\((.*)\)$/, "$1")
}