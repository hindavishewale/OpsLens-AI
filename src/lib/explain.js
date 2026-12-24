const CLAUSES = [['WITH','Defines temporary named results.'],['SELECT','Chooses the columns to return.'],['INSERT INTO','Adds new rows.'],['UPDATE','Changes existing rows.'],['DELETE','Removes rows.'],['FROM','Names the source table.'],['JOIN','Combines rows from another table.'],['WHERE','Keeps only rows that meet a condition.'],['GROUP BY','Collects rows into groups.'],['HAVING','Filters the groups.'],['ORDER BY','Sorts the output.'],['LIMIT','Caps the number of rows.'],['TOP','Caps the number of rows.'],['UNION','Stacks the results of queries.'],['VALUES','Supplies the values to write.'],['SET','Lists the new column values.']]
export function explainSql(sql, db) {
  const issues = []
  // blank out comments and quoted text so their contents are not analysed
  const code = sql.replace(/--[^\n]*|\/\*[\s\S]*?\*\/|'(?:''|[^'])*'/g, m => m[0] === "'" ? "''" : ' ').trim()
  if (code.replace(/''/g, '').includes("'")) issues.push('A single quote is not closed.')
  let depth = 0
  for (const ch of code) { if (ch === '(') depth++; if (ch === ')' && --depth < 0) break }
  if (depth) issues.push('Parentheses are not balanced.')
  const typo = { SELCT: 'SELECT', SELET: 'SELECT', FORM: 'FROM', WHER: 'WHERE', WEHRE: 'WHERE', GRUOP: 'GROUP', ODER: 'ORDER', UPDTE: 'UPDATE', DELTE: 'DELETE', INSRT: 'INSERT' }
  for (const [bad, good] of Object.entries(typo)) if (new RegExp(`\\b${bad}\\b`, 'i').test(code)) issues.push(`"${bad}" looks like a misspelling of ${good}.`)
  if (/,\s*(FROM|WHERE|GROUP|ORDER|\))/i.test(code)) issues.push('There is an extra comma before a keyword or parenthesis.')
  if (/(?<![<>!])=\s*NULL\b|(<>|!=)\s*NULL\b/i.test(code) && !/^UPDATE\b/i.test(code)) issues.push('Compare with IS NULL or IS NOT NULL, not = or <>.')
  if (/^(UPDATE|DELETE)\b/i.test(code) && !/\bWHERE\b/i.test(code)) issues.push('No WHERE clause: every row would be affected.')
  if (/\bWHERE\b[\s\S]*\b(COUNT|SUM|AVG|MIN|MAX)\s*\(/i.test(code) && !/\(\s*SELECT/i.test(code)) issues.push('Aggregate conditions usually belong in HAVING, not WHERE.')
  if (/\bSELECT\s+\*/i.test(code)) issues.push('Tip: SELECT * returns every column; list only those you need.')
  if (db === 'sqlserver' && /\bLIMIT\b/i.test(code)) issues.push('SQL Server has no LIMIT; use TOP or OFFSET … FETCH.')
  if (db !== 'sqlserver' && /\bTOP\s+\(?\d/i.test(code)) issues.push('TOP is SQL Server syntax; use LIMIT.')
  if (db !== 'mysql' && code.includes('`')) issues.push('Backticks are MySQL quoting.')
  const parts = CLAUSES.filter(([k]) => new RegExp(`\\b${k.replace(' ', '\\s+')}\\b`, 'i').test(code))
  if (!/^(SELECT|INSERT|UPDATE|DELETE|WITH|CREATE|ALTER|DROP|\()/i.test(code)) issues.push('The statement does not start with a recognised SQL command.')
  const tables = [...new Set([...code.matchAll(/\b(?:FROM|JOIN|UPDATE|INTO)\s+([\w.\[\]"`]+)/gi)].map(m => m[1]))]
  return { parts, issues, tables }
}
