const KEY = 'opslens.incidents.v1'
export function load() {
  try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v.filter(i => i?.id && i.result) : [] } catch { return [] }
}
export function save(list) {
  try { localStorage.setItem(KEY, JSON.stringify(list)); return true } catch { return false }
}
