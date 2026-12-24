export const Title = ({ children, sub }) => <header className="mb-6"><h1 className="text-2xl font-semibold text-white">{children}</h1><p className="mt-1 text-sm text-slate-400">{sub}</p></header>
const tone = { Critical: 'bg-red-500/15 text-red-300', High: 'bg-orange-500/15 text-orange-300', Medium: 'bg-amber-500/15 text-amber-200', Low: 'bg-sky-500/15 text-sky-300' }
export const Badge = ({ v }) => <span className={`rounded-full px-2.5 py-1 text-xs ${tone[v] || 'bg-slate-500/15 text-slate-300'}`}>{v}</span>
export const DbSelect = ({ value, onChange, all }) => (
  <select aria-label="Database" className="field sm:!w-48" value={value} onChange={e => onChange(e.target.value)}>
    {all && <option value="">All databases</option>}
    <option value="mysql">MySQL</option><option value="postgres">PostgreSQL</option><option value="sqlserver">SQL Server</option>
  </select>)
