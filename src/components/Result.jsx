import { Download, CheckCircle2, CircleAlert } from 'lucide-react'
import { Badge } from './ui'
import { downloadReport } from '../lib/report'
export default function Result({ item, onUpdate }) {
  const r = item.result
  const pdf = () => { try { downloadReport(item) } catch (e) { alert('Could not create the PDF: ' + e.message) } }
  return <section className="card mt-5 space-y-4">
    <div className="flex flex-wrap items-center gap-3"><h2 className="mr-auto text-lg font-semibold text-white">{r.title}</h2><Badge v={r.severity}/><Badge v={r.category}/></div>
    <p className="flex gap-2 text-sm text-amber-200">{item.confirmed ? <CheckCircle2 size={18}/> : <CircleAlert size={18}/>}{item.confirmed ? 'You marked this cause as confirmed.' : 'Suspected cause from a rule, not confirmed.'} {r.match}.</p>
    <div><h3 className="font-medium">Likely cause</h3><p className="text-sm text-slate-300">{r.cause}</p></div>
    <div><h3 className="font-medium">Evidence</h3>{r.evidence.length ? r.evidence.map(e => <p key={e} className="text-sm text-slate-300">{e}</p>) : <p className="text-sm text-slate-400">No matching signals.</p>}</div>
    <div><h3 className="font-medium">Steps to resolve</h3><ol className="list-decimal space-y-1 pl-5 text-sm text-slate-300">{r.steps.map(s => <li key={s}>{s}</li>)}</ol></div>
    {r.verify && <div><h3 className="mb-1 font-medium">Run this to verify</h3><pre className="code">{r.verify}</pre></div>}
    <div><h3 className="mb-1 font-medium">Error message</h3><pre className="code">{item.error}</pre></div>
    <textarea className="field" aria-label="Notes" placeholder="Investigation notes (saved automatically)" value={item.notes || ''} onChange={e => onUpdate({ ...item, notes: e.target.value })}/>
    <div className="flex flex-wrap gap-3">
      <button className="btn" onClick={pdf}><Download size={16}/>Download PDF</button>
      <button className="btn alt" onClick={() => onUpdate({ ...item, confirmed: !item.confirmed })}>{item.confirmed ? 'Mark as suspected' : 'Mark cause confirmed'}</button>
    </div>
  </section>
}
