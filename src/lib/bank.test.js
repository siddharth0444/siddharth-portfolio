import assert from 'node:assert/strict'
import { test } from 'node:test'
import curve from '../assets/data/credit-curve.json' with { type: 'json' }
import { costAt, noModelCost } from './bank.js'

const thresholds = Array.from({ length: 99 }, (_, i) => i + 1)
const cheapest = thresholds.reduce((best, t) => (costAt(curve, t) < costAt(curve, best) ? t : best))

test('the curve has a count for every threshold', () => {
  assert.equal(curve.missed.length, 101)
  assert.equal(curve.falseAlarms.length, 101)
  assert.ok(curve.defaulters < curve.customers)
})

test('the cheapest threshold sits where the chart description says, about 14 to 19%', () => {
  assert.ok(cheapest >= 14 && cheapest <= 19, `cheapest is ${cheapest}%`)
})

test('the model’s 17% matches the numbers on the project card', () => {
  const saving = 1 - costAt(curve, 17) / noModelCost(curve).best
  const caught = 1 - curve.missed[17] / curve.defaulters
  assert.equal(Math.round(saving * 100), 27, 'card says 27% lower cost')
  assert.equal(Math.round(caught * 100), 72, 'card says 72% of defaulters caught')
})

test('high thresholds end up costing more than flagging everyone', () => {
  const { flagEveryone } = noModelCost(curve)
  const crossing = thresholds.find((t) => t > cheapest && costAt(curve, t) > flagEveryone)
  assert.equal(crossing, 58)
})
