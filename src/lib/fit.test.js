import assert from 'node:assert/strict'
import { test } from 'node:test'
import { fit, randomFrom } from './fit.js'

const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} is not ${expected}`)

test('a perfect line is recovered exactly with R² of 1', () => {
  const points = [0, 0.25, 0.5, 0.75, 1].map((x) => ({ x, y: 0.2 + 0.6 * x }))
  const line = fit(points)
  close(line.start, 0.2)
  close(line.end, 0.8)
  close(line.r2, 1)
})

test('a flat line through the mean when y does not depend on x', () => {
  const points = [
    { x: 0.1, y: 0.4 },
    { x: 0.1, y: 0.6 },
    { x: 0.9, y: 0.4 },
    { x: 0.9, y: 0.6 },
  ]
  const line = fit(points)
  close(line.start, 0.5)
  close(line.end, 0.5)
  close(line.r2, 0)
})

test('the seeded generator repeats for the same seed and stays in [0, 1)', () => {
  const a = randomFrom(7)
  const b = randomFrom(7)
  for (let i = 0; i < 1000; i += 1) {
    const value = a()
    assert.equal(value, b())
    assert.ok(value >= 0 && value < 1)
  }
  assert.notEqual(randomFrom(1)(), randomFrom(2)())
})
