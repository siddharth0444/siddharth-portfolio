import assert from 'node:assert/strict'
import { test } from 'node:test'
import cities from '../assets/data/no2-cities.json' with { type: 'json' }
import { readRange, signedPercent } from './no2.js'

test('percentages use a true minus sign and always show a sign', () => {
  assert.equal(signedPercent(-0.391), '−39%')
  assert.equal(signedPercent(0.04), '+4%')
  assert.equal(signedPercent(0), '+0%')
})

test('a range only counts as a change when it leaves out zero', () => {
  assert.equal(readRange({ low: -0.5, high: -0.1 }).tone, 'down')
  assert.equal(readRange({ low: 0.05, high: 0.3 }).tone, 'up')
  assert.equal(readRange({ low: -0.2, high: 0.1 }).tone, 'unsure')
})

test('every city in the demo has a sensible estimate and range', () => {
  assert.ok(cities.length > 0)
  assert.ok(cities.some((city) => city.name === 'Jaipur'), 'the demo opens on Jaipur')
  for (const city of cities) {
    assert.ok(city.low <= city.effect && city.effect <= city.high, `${city.name}: estimate outside its range`)
    assert.ok(city.low >= -1 && city.high <= 1, `${city.name}: range runs off the chart`)
  }
})
