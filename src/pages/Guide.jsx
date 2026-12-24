import { useState } from 'react'
import { Title, Badge, DbSelect } from '../components/ui'
import { RULES } from '../lib/rules'
export default function Guide() {
  const [text, setText] = useState(''), [db, setDb] = useState('mysql')
  const list = RULES.filter(r => `${r.title} ${r.category} ${r.cause} ${r.codes[db].join(' ')}`.toLowerCase().includes(text.toLowerCase()))
  return <><Title sub="Ordered steps for common database problems. Select an issue to open it.">Troubleshooting guide</Title>
    <div className="mb-4 flex flex-col gap-3 sm:flex-row"><input className="field" placeholder="Search issue, category or error code" value={text} onChange={e => setText(e.target.value)}/><DbSelect value={db} onChange={setDb}/></div>
    <div className="space-y-3">{list.map(r => <details key={r.id} className="card"><summary className="flex cursor-pointer flex-wrap items-center gap-3"><span className="mr-auto font-medium">{r.title}</span><span className="text-xs text-slate-400">Codes: {r.codes[db].join(', ')}</span><Badge v={r.severity}/></summary>
      <p className="my-3 text-sm text-slate-300">{r.cause}</p><ol className="mb-3 list-decimal space-y-1 pl-5 text-sm">{r.steps.map(s => <li key={s}>{s}</li>)}</ol><pre className="code">{r.verify[db]}</pre></details>)}
      {!list.length && <p className="text-sm text-slate-400">No guide matches. Try a shorter word or a code.</p>}</div>
  </>
}
