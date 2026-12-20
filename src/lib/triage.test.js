import assert from 'node:assert/strict'
import { test } from 'node:test'
import answers from '../assets/data/supportiq-answers.json' with { type: 'json' }
import model from '../assets/data/supportiq-model.json' with { type: 'json' }
import { normalize, triage } from './triage.js'

for (const expected of answers) {
  test(`agrees with the Python model on ${JSON.stringify(expected.text)}`, () => {
    const result = triage(model, expected.text)
    assert.equal(result.category, expected.category)
    assert.equal(result.sentiment, expected.sentiment)
    assert.equal(result.priority, expected.priority)
    // Both are rounded: the weights to 4 decimals, and Python's answer too
    assert.ok(Math.abs(result.confidence - expected.confidence) < 0.001, `${result.confidence} vs ${expected.confidence}`)
  })
}

test('links are replaced and spaces are tidied before reading', () => {
  assert.equal(normalize('  see\nwww.example.com   please '), 'see URL please')
})

test('says what it based each answer on', () => {
  const result = triage(model, 'Charged twice for my order, need refund asap')
  assert.ok(result.clues.length > 0)
  assert.deepEqual(result.moodWords, ['charged twice', 'refund'])
  assert.deepEqual(result.urgentWords, ['asap', 'charged twice'])
})

test('admits when it knows none of the words', () => {
  assert.equal(triage(model, 'zzz qqq').recognised, false)
  assert.equal(triage(model, 'constructor toString').recognised, false)
  assert.equal(triage(model, 'refund').recognised, true)
})
