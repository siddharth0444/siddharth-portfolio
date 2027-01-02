import assert from 'node:assert/strict'
import { test } from 'node:test'
import { projects } from '../data.js'
import { papers, pickTool, showCall } from './askPage.js'

test('the example buttons each pick the right tool', () => {
  assert.deepEqual(pickTool('make the page pink'), { tool: 'set_paper', args: { color: 'pink' } })
  assert.deepEqual(pickTool('show me the AI agent'), { tool: 'open_project', args: { id: 'deckhand' } })
  assert.equal(pickTool('email Siddharth').tool, 'write_email')
})

test('only the tool that leaves the page asks first', () => {
  assert.equal(pickTool('I want to hire him').asksFirst, true)
  for (const request of ['mint please', 'open the shop', 'your experience']) assert.equal(pickTool(request).asksFirst, undefined)
})

test('a request not to do something does nothing', () => {
  assert.equal(pickTool('don’t make it pink'), null)
  assert.equal(pickTool("don't email him"), null)
})

test('unknown or empty requests pick no tool', () => {
  for (const request of ['', '   ', '🙂', 'order me a pizza', 'constructor']) assert.equal(pickTool(request), null)
})

test('words only count when they are whole words', () => {
  assert.equal(pickTool('a macro for the airport'), null)
})

test('every colour it can pick is a real paper, and every project is on the page', () => {
  for (const color of Object.keys(papers)) assert.equal(pickTool(color).args.color, color)
  for (const word of ['deckhand', 'shop', 'credit', 'ticket', 'pollution']) {
    assert.ok(projects.some((project) => project.id === pickTool(word).args.id), word)
  }
})

test('a tool call reads like code', () => {
  assert.equal(showCall(pickTool('go blue')), 'set_paper({ color: "blue" })')
})
