// Preserve list priority and the spelling of the first occurrence of each filename.
export function audioExcludeNames(value = '') {
  const seen = new Set()
  return value.split(/[,;]/).map(entry => entry.trim().split(/[\\/]/).pop().trim()).filter(name => {
    const key = name.toLowerCase()
    if (!key || seen.has(key)) return false
    seen.add(key)
    return true
  })
}
