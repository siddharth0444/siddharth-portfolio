// Extracts the per-city NO2 lockdown results for the "Pick your city" demo.
// Usage: node scripts/build-no2-cities.mjs ../../india-air-quality-analysis/reports/tables/lockdown_by_city_NO2.csv
import { readFileSync, writeFileSync } from 'node:fs'

const source = process.argv[2]
if (!source) {
  console.error('Pass the path to lockdown_by_city_NO2.csv from the india-air-quality-analysis repo.')
  process.exit(1)
}

const [header, ...lines] = readFileSync(source, 'utf8').trim().split(/\r?\n/)
const columns = header.split(',')
const rows = lines.map((line) => Object.fromEntries(line.split(',').map((value, i) => [columns[i], value])))
const number = (value) => {
  const parsed = Number(value)
  if (value === undefined || value === '' || Number.isNaN(parsed)) throw new Error(`Bad number "${value}" in ${source}`)
  return Math.round(parsed * 1000) / 1000
}

// Same cities as the headline result: those with a stable 2019 baseline
const cities = rows
  .filter((row) => row.stable_baseline === 'True')
  .map((row) => ({
    name: row.City,
    simple: number(row.raw_change),
    effect: number(row.adjusted_change),
    low: number(row.ci_low),
    high: number(row.ci_high),
  }))

writeFileSync(new URL('../src/assets/data/no2-cities.json', import.meta.url), `${JSON.stringify(cities)}\n`)
console.log(`Wrote ${cities.length} cities`)
