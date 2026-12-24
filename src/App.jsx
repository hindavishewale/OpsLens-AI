import { useEffect, useState } from 'react'
import { LayoutDashboard, SearchCode, BookOpen, Braces, History as HistoryIcon, Menu, X, ScanSearch } from 'lucide-react'
import Dashboard from './pages/Dashboard'
import Analyzer from './pages/Analyzer'
import Guide from './pages/Guide'
import Explainer from './pages/Explainer'
import History from './pages/History'
import { load, save } from './lib/storage'
import { diagnose } from './lib/rules'
import { SAMPLES } from './lib/samples'
const NAV = [['dashboard','Dashboard',LayoutDashboard],['analyzer','Error analyzer',SearchCode],['guide','Troubleshooting',BookOpen],['explainer','Query explainer',Braces],['history','Incident history',HistoryIcon]]
const fromHash = () => NAV.some(n => n[0] === location.hash.slice(1)) ? location.hash.slice(1) : 'dashboard'
export default function App() {
  const [page, setPage] = useState(fromHash), [items, setItems] = useState(load), [menu, setMenu] = useState(false), [selected, setSelected] = useState(null), [warn, setWarn] = useState(false)
  useEffect(() => { const on = () => setPage(fromHash()); addEventListener('hashchange', on); return () => removeEventListener('hashchange', on) }, [])
  useEffect(() => setWarn(!save(items)), [items])
  const go = p => { location.hash = p; setMenu(false) }
  const props = { items, go, selected, setSelected,
    add: i => setItems(l => [i, ...l]),
    update: i => setItems(l => l.map(x => x.id === i.id ? i : x)),
    remove: id => setItems(l => l.filter(x => x.id !== id)),
    open: id => { setSelected(id); go('history') },
    loadSamples: () => setItems(SAMPLES.map((s, n) => ({ ...s, id: `sample-${n}`, date: new Date(Date.now() - n * 36e5).toISOString(), result: diagnose(s.error, s.db) }))) }
  const Page = { dashboard: Dashboard, analyzer: Analyzer, guide: Guide, explainer: Explainer, history: History }[page]
  return <div className="min-h-screen lg:flex">
    <aside className="border-b border-blue-900/60 bg-[#0a1730] p-4 lg:sticky lg:top-0 lg:h-screen lg:w-60 lg:shrink-0 lg:border-r">
      <div className="flex items-center gap-2 text-lg font-semibold text-white"><ScanSearch className="text-blue-400"/>OpsLens AI<button className="ml-auto lg:hidden" aria-label="Toggle menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button></div>
      <nav className={`${menu ? 'block' : 'hidden'} mt-5 space-y-1 lg:block`}>{NAV.map(([id, label, I]) => <button key={id} onClick={() => go(id)} aria-current={page === id ? 'page' : undefined} className={`flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${page === id ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-blue-950'}`}><I size={18}/>{label}</button>)}</nav>
      <p className="mt-6 hidden text-xs text-slate-500 lg:block">Rule-based diagnostics. No LLM or external service; data stays in this browser.</p>
    </aside>
    <main className="mx-auto w-full min-w-0 max-w-5xl p-4 sm:p-8">{warn && <p role="alert" className="mb-4 text-amber-300">Browser storage is unavailable. History will be lost on reload.</p>}<Page {...props}/></main>
  </div>
}
