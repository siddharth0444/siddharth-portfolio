import assert from 'node:assert/strict'
import { test } from 'node:test'
import { along, cellsFrom, pairUp, push, spring } from './pixels.js'

test('only inked cells become squares', () => {
  const cells = cellsFrom((x) => x < 10, 20, 20, 5)
  assert.equal(cells.length, 8) // 2 columns by 4 rows
  assert.ok(cells.every((cell) => cell.x < 10))
})

test('every target gets a start, whichever word has more squares', () => {
  const line = (count) => Array.from({ length: count }, (_, x) => ({ x, y: 0 }))
  for (const [a, b] of [[3, 10], [10, 3], [5, 5]]) {
    const pairs = pairUp(line(a), line(b))
    assert.equal(pairs.length, b)
    assert.ok(pairs.every((pair) => pair.from && pair.to))
  }
  assert.equal(pairUp([], line(4)).length, 4)
})

test('a flight starts and ends exactly on its cells, however much it bends', () => {
  const pair = { from: { x: 5, y: 9 }, to: { x: 80, y: 40 } }
  const near = (point, cell) => assert.ok(Math.hypot(point.x - cell.x, point.y - cell.y) < 1e-9)
  near(along(pair, 0, 60, -90), pair.from)
  near(along(pair, 1, 60, -90), pair.to)
  near(along(pair, 1.7, 60, -90), pair.to)
})

test('a pushed square always springs home', () => {
  const p = { to: { x: 0, y: 0 }, ox: 0, oy: 0, vx: 0, vy: 0 }
  push(p, 5, 3, 80, 30)
  assert.ok(p.vx < 0 && p.vy < 0, 'moves away from the pointer')
  let steps = 0
  while (!spring(p)) assert.ok(++steps < 400, 'settles')
  assert.deepEqual([p.ox, p.oy], [0, 0])
})

test('the pointer only moves squares near it', () => {
  const p = { to: { x: 200, y: 0 }, ox: 0, oy: 0, vx: 0, vy: 0 }
  push(p, 0, 0, 80, 30)
  assert.deepEqual([p.vx, p.vy], [0, 0])
})
