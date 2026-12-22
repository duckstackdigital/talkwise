// Writes the page's content into dist/index.html, so crawlers that don't run
// JavaScript (most AI crawlers) can read it. Also writes dist/llms.txt.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { llmsText, render, structuredData } from '../dist-ssr/entry-server.js'

const file = new URL('../dist/index.html', import.meta.url)
let html = await readFile(file, 'utf8')

const json = JSON.stringify(structuredData()).replaceAll('<', '\\u003c')
for (const [marker, content] of [
  ['<!--structured-data-->', `<script type="application/ld+json">${json}</script>`],
  ['<!--app-html-->', render()],
]) {
  if (!html.includes(marker)) throw new Error(`index.html is missing ${marker}`)
  html = html.replace(marker, () => content)
}

await writeFile(file, html)
await writeFile(new URL('../dist/llms.txt', import.meta.url), llmsText())
await rm(new URL('../dist-ssr', import.meta.url), { recursive: true })
console.log('Pre-rendered dist/index.html and dist/llms.txt')
