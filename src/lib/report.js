import { jsPDF } from 'jspdf'
import { DBS } from './rules'
export function downloadReport(i) {
  const doc = new jsPDF(); let y = 18
  const write = (text, size = 10, bold = false, font = 'helvetica') => {
    doc.setFont(font, bold ? 'bold' : 'normal'); doc.setFontSize(size)
    for (const line of doc.splitTextToSize(String(text), 180)) {
      if (y > 282) { doc.addPage(); y = 18 }
      doc.text(line, 15, y); y += size * 0.5
    }
    y += 2
  }
  const section = (h, body, font) => { y += 3; write(h, 12, true); write(body, 10, false, font) }
  const r = i.result
  write('OpsLens AI incident report', 18, true)
  write(`${i.title}\n${DBS[i.db]} | ${new Date(i.date).toLocaleString()} | Status: ${i.confirmed ? 'Cause confirmed by user' : 'Suspected, not confirmed'}`)
  section('Error message', i.error, 'courier')
  section('Diagnosis', `${r.title} (${r.category}, ${r.severity} severity)\n${r.match}`)
  section('Likely cause', r.cause)
  section('Evidence', r.evidence.join('\n') || 'None')
  section('Recommended steps', r.steps.map((s, n) => `${n + 1}. ${s}`).join('\n'))
  if (r.verify) section('Verification query', r.verify, 'courier')
  if (i.notes) section('Notes', i.notes)
  y += 4; write('Rule-based suggestions, not a confirmed root cause. Verify before changing production.', 9)
  doc.save(`opslens-${i.id}.pdf`)
}
