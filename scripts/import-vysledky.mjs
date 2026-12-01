// Stáhne umístění F.U.J. z oficiálního systému ČAU (vysledky.frisbee.cz)
// a vypíše kandidáty na nové řádky do src/data/results.json, které tam ještě nejsou.
//
//   npm run import:vysledky              # projde turnaje 1–200
//   npm run import:vysledky -- 70 90     # jen rozsah ID
//
// Výstup: scripts/out/vysledky-candidates.json – zkontroluj, doplň comp/season/event a vlož.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const BASE = 'https://vysledky.frisbee.cz'
const [from = 1, to = 200] = process.argv.slice(2).map(Number)
const TEAM = /^F\.?\s?U\.?\s?J\.?( B| C)?$/i

const text = (html) => html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ')

const { results } = JSON.parse(readFileSync(new URL('../src/data/results.json', import.meta.url)))
const known = new Set(results.filter((r) => r.url?.includes('vysledky.frisbee.cz')).map((r) => r.url.match(/tournaments\/(\d+)/)?.[1]))

const guess = (title) => {
  const t = title.toLowerCase()
  const division = /women/.test(t) ? 'women' : /open/.test(t) ? (/u20/.test(t) ? 'u20' : 'open') : /mix|beach/.test(t) ? 'mix' : /u20|u16/.test(t) ? 'u20' : '?'
  const comp = /kvali/.test(t) ? 'kvali' : /beach/.test(t) ? 'beach-mcr' : /1\. liga/.test(t) ? '? mcr|hmcr' : '?'
  return { division, comp }
}

const out = []
const lineupsOut = {}
for (let id = from; id <= to; id++) {
  if (known.has(String(id))) continue
  const res = await fetch(`${BASE}/tournaments/${id}/tournament-placement`)
  if (!res.ok) continue
  const html = await res.text()
  const title = (html.match(/<title>([^<]+)<\/title>/)?.[1] || '').replace(' - Final placement', '').trim()
  const body = text(html).split('Spirit placement')[0]
  const rows = [...body.matchAll(/(\d+)\. ([^→]+?)(?= → | \d+\. |$)/g)].map((m) => ({ place: +m[1], team: m[2].trim() }))
  const ours = rows.filter((r) => TEAM.test(r.team))
  if (!ours.length) continue
  const detail = text(await (await fetch(`${BASE}/tournaments/${id}/tournament-detail`)).text())
  const date = detail.match(/(\d{1,2})\. ?(\d{1,2})\. ?(20\d\d)/)
  const field = detail.match(/Field: ([^–]+)/)?.[1]?.trim()
  // soupisky týmů F.U.J. (pro src/data/lineups.json)
  const stats = await (await fetch(`${BASE}/tournaments/${id}/tournament-statistics`)).text()
  const teamLinks = Object.fromEntries([...stats.matchAll(/href="(\/tournaments\/\d+\/team\/\d+\/)"[^>]*>\s*([^<]+?)\s*</g)].filter((m) => TEAM.test(m[2].trim())).map((m) => [m[2].trim(), m[1]]))
  for (const [team, href] of Object.entries(teamLinks)) {
    const html = await (await fetch(BASE + href + 'roster/')).text()
    const players = [...html.matchAll(/player-number">\s*([^<]*?)\s*<\/span>\s*<span class="player-name">([^<]+)<\/span>[\s\S]*?stat-value[^>]*>(\d+)<[\s\S]*?stat-value[^>]*>(\d+)</g)]
      .map((m) => [m[1] === '0' ? '' : m[1], ((w) => [w.at(-1), ...w.slice(0, -1)].join(' '))(m[2].trim().split(/\s+/)), +m[3], +m[4]])
    lineupsOut[`${id}|${team.replace(/^F\.?\s?U\.?\s?J\.?/i, 'F.U.J.')}`] = { stats: players.some((p) => p[2] || p[3]), players }
  }
  for (const r of ours) {
    out.push({
      year: date ? +date[3] : null,
      date: date ? `${date[3]}-${date[2].padStart(2, '0')}-${date[1].padStart(2, '0')}` : null,
      ...guess(title), event: title, location: field || '', place: r.place,
      team: r.team.replace(/^F\.?\s?U\.?\s?J\.?/i, 'F.U.J.'), source: 'vysledky',
      url: `${BASE}/tournaments/${id}/tournament-placement`,
      lineup: `${id}|${r.team.replace(/^F\.?\s?U\.?\s?J\.?/i, 'F.U.J.')}`,
    })
  }
  console.log(`#${id} ${title}: ${ours.map((o) => `${o.place}. ${o.team}`).join(', ')}`)
}

mkdirSync(new URL('./out/', import.meta.url), { recursive: true })
writeFileSync(new URL('./out/vysledky-candidates.json', import.meta.url), JSON.stringify(out, null, 2))
writeFileSync(new URL('./out/lineups-candidates.json', import.meta.url), JSON.stringify(lineupsOut, null, 1))
console.log(`\n${out.length} výsledků → scripts/out/vysledky-candidates.json, ${Object.keys(lineupsOut).length} sestav → scripts/out/lineups-candidates.json`)
