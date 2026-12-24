import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { Title, Badge, DbSelect } from '../components/ui'
import Result from '../components/Result'
import { DBS } from '../lib/rules'
export default function History({ items, update, remove, selected, setSelected }) {
  const [text, setText] = useState(''), [db, setDb] = useState('')
  const list = items.filter(i => (!db || i.db === db) && `${i.title} ${i.error} ${i.result.category} ${i.notes || ''}`.toLowerCase().includes(text.toLowerCase()))
  const current = items.find(i => i.id === selected)
  return <><Title sub="Search, reopen or delete past analyses.">Incident history</Title>
    <div className="mb-4 flex flex-col gap-3 sm:flex-row"><input className="field" placeholder="Search title, error, category or notes" value={text} onChange={e => setText(e.target.value)}/><DbSelect all value={db} onChange={setDb}/></div>
    <div className="card overflow-x-auto">{!list.length ? <p className="text-sm text-slate-400">{items.length ? 'No incidents match this search.' : 'No incidents saved yet. Use the Error analyzer to add one.'}</p> :
      <table className="w-full min-w-[520px] text-left text-sm"><thead className="text-slate-400"><tr><th className="pb-2">Incident</th><th>Database</th><th>Severity</th><th>Status</th><th><span className="sr-only">Delete</span></th></tr></thead><tbody>
        {list.map(i => <tr key={i.id} className={`border-t border-blue-900/50 ${i.id === selected ? 'bg-blue-900/30' : ''}`}><td className="py-3"><button className="cursor-pointer text-left text-blue-300 hover:underline" onClick={() => setSelected(i.id)}>{i.title}</button></td><td>{DBS[i.db]}</td><td><Badge v={i.result.severity}/></td><td>{i.confirmed ? 'Confirmed' : 'Suspected'}</td><td><button aria-label={`Delete ${i.title}`} className="cursor-pointer p-2 text-red-300" onClick={() => confirm(`Delete "${i.title}"?`) && remove(i.id)}><Trash2 size={16}/></button></td></tr>)}
      </tbody></table>}</div>
    {current && <Result item={current} onUpdate={update}/>}
  </>
}
