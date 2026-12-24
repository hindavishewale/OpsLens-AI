import { useState } from 'react'
import { Search } from 'lucide-react'
import { Title, DbSelect } from '../components/ui'
import Result from '../components/Result'
import { diagnose, validate } from '../lib/rules'
import { SAMPLES } from '../lib/samples'
export default function Analyzer({ items, add, update }) {
  const [f, setF] = useState({ db: 'mysql', title: '', error: '' }), [msg, setMsg] = useState(''), [id, setId] = useState(null)
  const set = (k, v) => { setF(o => ({ ...o, [k]: v })); setMsg('') }
  const run = () => {
    const problem = validate(f.error); if (problem) return setMsg(problem)
    const item = { id: Date.now().toString(36), date: new Date().toISOString(), db: f.db, error: f.error.trim(), result: diagnose(f.error, f.db) }
    item.title = f.title.trim() || item.result.title
    add(item); setId(item.id)
  }
  const current = items.find(i => i.id === id)
  return <><Title sub="Matched against built-in rules in your browser. Remove passwords and personal data before pasting.">SQL error analyzer</Title>
    <div className="card space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row"><DbSelect value={f.db} onChange={v => set('db', v)}/><input className="field" maxLength={80} placeholder="Incident title (optional)" value={f.title} onChange={e => set('title', e.target.value)}/></div>
      <textarea className="field min-h-36 font-mono" aria-label="Error message" placeholder="Paste the full error message, including its code" value={f.error} onChange={e => set('error', e.target.value)}/>
      {msg && <p role="alert" className="text-sm text-red-300">{msg}</p>}
      <button className="btn" onClick={run}><Search size={16}/>Analyze error</button>
      <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400">Try a sample:{SAMPLES.map(s => <button key={s.title} className="btn alt !py-1 !text-xs" onClick={() => { setF(s); setMsg(''); setId(null) }}>{s.title}</button>)}</div>
    </div>
    {current && <Result item={current} onUpdate={update}/>}
  </>
}
