import { Activity, AlertTriangle, CheckCircle2, Layers } from 'lucide-react'
import { Title, Badge } from '../components/ui'
import { DBS } from '../lib/rules'
const count = (list, key) => Object.entries(list.reduce((a, i) => (a[key(i)] = (a[key(i)] || 0) + 1, a), {})).sort((a, b) => b[1] - a[1])
const Bars = ({ title, data, total }) => <div className="card"><h2 className="mb-3 font-medium">{title}</h2>{data.map(([k, n]) => <div key={k} className="mb-3 text-sm"><div className="flex justify-between"><span>{k}</span><span>{n}</span></div><div className="mt-1 h-2 rounded bg-blue-950"><div className="h-2 rounded bg-blue-500" style={{ width: `${n / total * 100}%` }}/></div></div>)}</div>
export default function Dashboard({ items, go, open, loadSamples }) {
  const stats = [['Incidents analyzed', items.length, Activity], ['Error categories', count(items, i => i.result.category).length, Layers], ['High or critical', items.filter(i => ['High','Critical'].includes(i.result.severity)).length, AlertTriangle], ['Causes confirmed', items.filter(i => i.confirmed).length, CheckCircle2]]
  return <><Title sub="Your incident activity, stored in this browser.">Dashboard</Title>
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{stats.map(([l, n, I]) => <div key={l} className="card"><I size={20} className="text-blue-400"/><p className="mt-3 text-3xl font-semibold text-white">{n}</p><p className="text-sm text-slate-400">{l}</p></div>)}</div>
    {!items.length ? <div className="card mt-5"><p className="mb-3">No incidents yet. Analyze an error or load sample data to explore.</p><div className="flex flex-wrap gap-3"><button className="btn" onClick={() => go('analyzer')}>Analyze an error</button><button className="btn alt" onClick={loadSamples}>Load sample incidents</button></div></div> : <>
      <div className="mt-5 grid gap-4 md:grid-cols-2"><Bars title="By category" data={count(items, i => i.result.category)} total={items.length}/><Bars title="By database" data={count(items, i => DBS[i.db])} total={items.length}/></div>
      <div className="card mt-5"><h2 className="mb-2 font-medium">Recent activity</h2>{items.slice(0, 5).map(i => <button key={i.id} onClick={() => open(i.id)} className="flex w-full cursor-pointer items-center justify-between gap-3 border-t border-blue-900/50 py-3 text-left text-sm hover:text-blue-300"><span>{i.title}<span className="block text-xs text-slate-500">{DBS[i.db]}, {new Date(i.date).toLocaleString()}</span></span><Badge v={i.result.severity}/></button>)}</div></>}
  </>
}
