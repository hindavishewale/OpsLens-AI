import test from 'node:test'
import assert from 'node:assert/strict'
import { diagnose, validate } from '../src/lib/rules.js'
import { explainSql } from '../src/lib/explain.js'
import { SAMPLES } from '../src/lib/samples.js'
test('samples are classified', () => assert.deepEqual(SAMPLES.map(s => diagnose(s.error, s.db).ruleId), ['deadlock','dup','disk','maxconn','auth','table']))
test('same code differs by database', () => {
  assert.equal(diagnose('ERROR 1205: Lock wait timeout exceeded', 'mysql').ruleId, 'lock')
  assert.equal(diagnose('Msg 1205: Transaction was deadlocked', 'sqlserver').ruleId, 'deadlock')
})
test('unknown and invalid input', () => { assert.equal(diagnose('something odd happened', 'mysql').ruleId, null); assert.ok(validate('  ')) })
test('explainer finds mistakes', () => {
  assert.ok(explainSql('DELETE FROM users', 'mysql').issues.some(i => i.includes('WHERE')))
  assert.equal(explainSql("SELECT id FROM t WHERE a = '(' AND b >= 1", 'mysql').issues.length, 0)
})
