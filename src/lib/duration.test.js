import assert from 'node:assert/strict'
import { test } from 'node:test'
import { experience } from '../data.js'
import { duration } from './duration.js'

test('counts both the first and the last month', () => {
  assert.equal(duration('Aug 2026 – Nov 2026'), '4 mos')
  assert.equal(duration('Jul 2024 – Aug 2024'), '2 mos')
  assert.equal(duration('Mar 2025 – Mar 2025'), '1 mo')
})

test('rolls whole years over', () => {
  assert.equal(duration('Jan 2024 – Dec 2024'), '1 yr')
  assert.equal(duration('Jan 2023 – Mar 2025'), '2 yrs 3 mos')
})

test('every role on the page has dates it can read', () => {
  for (const job of experience) assert.match(duration(job.dates), /\d/)
})

test('refuses dates it does not understand', () => {
  assert.throws(() => duration('Summer 2024 – Aug 2024'))
})
