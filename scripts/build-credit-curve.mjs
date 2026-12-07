// Summarises the Credit Risk Scorer's test-set predictions for the threshold demo.
// Usage: node scripts/build-credit-curve.mjs ../../credit-risk-scorer/reports/tables/predictions.csv
import { readFileSync, writeFileSync } from 'node:fs'

const source = process.argv[2]
if (!source) {
  console.error('Pass the path to predictions.csv from the credit-risk-scorer repo.')
  process.exit(1)
}

const [header, ...lines] = readFileSync(source, 'utf8').trim().split(/\r?\n/)
const columns = header.split(',')
const at = (name) => {
  const index = columns.indexOf(name)
  if (index === -1) throw new Error(`Column "${name}" not found in ${source}`)
  return index
}
const [split, target, probability] = [at('split'), at('default'), at('probability')]

// Only customers the model never saw in training
const test = lines
  .map((line) => line.split(','))
  .filter((row) => row[split] === 'test')
  .map((row) => ({ defaulted: row[target] === '1', p: Number(row[probability]) }))

// Index = threshold in percent. A customer is flagged when p >= threshold.
const missed = []
const falseAlarms = []
for (let percent = 0; percent <= 100; percent += 1) {
  const threshold = percent / 100
  missed.push(test.filter((c) => c.defaulted && c.p < threshold).length)
  falseAlarms.push(test.filter((c) => !c.defaulted && c.p >= threshold).length)
}

const summary = {
  customers: test.length,
  defaulters: test.filter((c) => c.defaulted).length,
  missed,
  falseAlarms,
}

writeFileSync(new URL('../src/assets/data/credit-curve.json', import.meta.url), `${JSON.stringify(summary)}\n`)
console.log(`Wrote ${test.length} customers, ${summary.defaulters} defaulters`)
