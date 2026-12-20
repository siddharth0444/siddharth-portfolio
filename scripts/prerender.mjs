// Writes the page's HTML into dist/index.html after a build, so the text is there before any
// JavaScript runs: for search engines, link previews, slow phones and browsers without it.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { build } from 'vite'

const outDir = 'node_modules/.prerender'
await build({ logLevel: 'warn', build: { ssr: 'src/prerender.jsx', outDir, emptyOutDir: true } })

const { render } = await import(new URL(`../${outDir}/prerender.js`, import.meta.url))
const page = new URL('../dist/index.html', import.meta.url)
const empty = '<div id="root"></div>'
const template = readFileSync(page, 'utf8')
if (!template.includes(empty)) throw new Error('dist/index.html has no empty root to fill')

const html = render()
writeFileSync(page, template.replace(empty, () => `<div id="root">${html}</div>`))
rmSync(outDir, { recursive: true })
console.log(`Pre-rendered ${Math.round(html.length / 1024)} kB of HTML`)
