import { useState } from 'react'
import { Title, DbSelect } from '../components/ui'
import { explainSql } from '../lib/explain'
const SAMPLE = "SELECT c.name, COUNT(o.id) AS orders\nFROM customers c\nJOIN orders o ON o.customer_id = c.id\nWHERE o.status = 'paid'\nGROUP BY c.name\nORDER BY orders DESC\nLIMIT 10;"
export default function Explainer() {
  const [sql, setSql] = useState(''), [db, setDb] = useState('mysql'), [out, setOut] = useState(null), [msg, setMsg] = useState('')
  const run = () => { if (!sql.trim() || sql.length > 10000) { setOut(null); return setMsg('Enter a query of up to 10,000 characters.') } setMsg(''); setOut(explainSql(sql, db)) }
  return <><Title sub="A plain-language outline and common-mistake checks. This is not a full SQL parser, and nothing is executed.">SQL query explainer</Title>
    <div className="card space-y-3"><DbSelect value={db} onChange={v => { setDb(v); setOut(null) }}/><textarea className="field min-h-44 font-mono" aria-label="SQL query" placeholder="Paste a SQL query" value={sql} onChange={e => { setSql(e.target.value); setOut(null) }}/>
      {msg && <p role="alert" className="text-sm text-red-300">{msg}</p>}
      <div className="flex gap-3"><button className="btn" onClick={run}>Explain query</button><button className="btn alt" onClick={() => { setSql(SAMPLE); setDb('mysql'); setOut(null); setMsg('') }}>Use sample</button></div></div>
    {out && <div className="mt-5 grid gap-4 md:grid-cols-2"><div className="card"><h2 className="mb-2 font-medium">What it does</h2>{out.parts.map(([k, v]) => <p key={k} className="mb-1 text-sm"><b className="text-blue-300">{k}</b>: {v}</p>)}{out.tables.length > 0 && <p className="mt-3 text-sm text-slate-400">Tables referenced: {out.tables.join(', ')}</p>}</div>
      <div className="card"><h2 className="mb-2 font-medium">Checks</h2>{out.issues.length ? out.issues.map(i => <p key={i} className="mb-2 text-sm text-amber-200">{i}</p>) : <p className="text-sm text-slate-300">No common mistakes found. The query may still have other errors.</p>}</div></div>}
  </>
}
