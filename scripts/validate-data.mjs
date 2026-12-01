// Kontrola dat před buildem: povinná pole, povolené hodnoty, duplicity.
import { readFileSync } from 'node:fs'

const { results } = JSON.parse(readFileSync(new URL('../src/data/results.json', import.meta.url)))
const { lineups } = JSON.parse(readFileSync(new URL('../src/data/lineups.json', import.meta.url)))
const COMPS = ['mcr', 'hmcr', 'beach-mcr', 'junior', 'kvali', 'intl', 'eucf', 'tournament']
const DIVS = ['open', 'women', 'mix', 'junior-open', 'junior-women', 'junior-mix', 'u20']
const SEASONS = ['outdoor', 'indoor', 'beach']
const errors = []
const seen = new Set()

results.forEach((r, i) => {
  const at = `#${i} ${r.year} ${r.event}`
  for (const k of ['year', 'season', 'comp', 'division', 'event', 'place', 'team', 'source']) if (r[k] === undefined || r[k] === '') errors.push(`${at}: chybí ${k}`)
  if (!COMPS.includes(r.comp)) errors.push(`${at}: neznámé comp "${r.comp}"`)
  if (!DIVS.includes(r.division)) errors.push(`${at}: neznámá division "${r.division}"`)
  if (!SEASONS.includes(r.season)) errors.push(`${at}: neznámá season "${r.season}"`)
  if (!Number.isInteger(r.place) || r.place < 1) errors.push(`${at}: place musí být kladné celé číslo`)
  if (r.date && !/^\d{4}-\d{2}-\d{2}$/.test(r.date)) errors.push(`${at}: date musí být YYYY-MM-DD`)
  if (r.date && +r.date.slice(0, 4) !== r.year) errors.push(`${at}: rok v date nesedí s year`)
  const key = [r.year, r.comp, r.division, r.event, r.team, r.place].join('|')
  if (seen.has(key)) errors.push(`${at}: duplicitní záznam`)
  seen.add(key)
  if (r.lineup && !lineups[r.lineup]) errors.push(`${at}: sestava "${r.lineup}" v lineups.json neexistuje`)
})

if (errors.length) {
  console.error(`✗ results.json: ${errors.length} chyb\n` + errors.join('\n'))
  process.exit(1)
}
const used = new Set(results.map((r) => r.lineup).filter(Boolean))
for (const k of Object.keys(lineups)) if (!used.has(k)) console.warn(`! sestava ${k} není navázaná na žádný výsledek`)
console.log(`✓ results.json OK (${results.length} záznamů, ${used.size} sestav)`)
