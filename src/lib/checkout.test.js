import assert from 'node:assert/strict'
import { test } from 'node:test'
import { attempts, runChecks } from './checkout.js'

const stoppedBy = (label) => {
  const { open, results } = runChecks(attempts.find((attempt) => attempt.label === label).request)
  return open ? null : results.find((check) => check.result === 'fail').id
}

test('an honest buyer gets the files', () => {
  assert.equal(stoppedBy('Pay normally'), null)
})

test('each trick is stopped by the check made for it', () => {
  assert.equal(stoppedBy('Fake a payment'), 'signature')
  assert.equal(stoppedBy('Edit the link'), 'signature')
  assert.equal(stoppedBy('Use an old link'), 'age')
  assert.equal(stoppedBy('Refund, then download'), 'refund')
  assert.equal(stoppedBy('Take extra files'), 'version')
})

test('nothing runs after the check that fails', () => {
  for (const { request } of attempts) {
    const results = runChecks(request).results.map((check) => check.result)
    const failed = results.indexOf('fail')
    if (failed === -1) continue
    assert.ok(results.slice(0, failed).every((result) => result === 'pass'))
    assert.ok(results.slice(failed + 1).every((result) => result === 'skipped'))
  }
})

test('a link stops working at exactly 30 days', () => {
  const honest = attempts[0].request
  assert.equal(runChecks({ ...honest, days: 29.9 }).open, true)
  assert.equal(runChecks({ ...honest, days: 30 }).open, false)
})

test('the upgraded version opens every file', () => {
  const upgraded = { ...attempts[0].request, bought: 'upgraded' }
  assert.equal(runChecks({ ...upgraded, wants: 'guide' }).open, true)
  assert.equal(runChecks({ ...upgraded, wants: 'playbook' }).open, true)
})
