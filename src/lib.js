import { createContext, useContext } from 'react'
import resultsData from './data/results.json'
import lineupsData from './data/lineups.json'
import rostersData from './data/rosters.json'
import aliasData from './data/player-aliases.json'

export const LangContext = createContext({ lang: 'cs', setLang: () => {} })
export const useLang = () => useContext(LangContext)
export const t = (obj, lang) => (typeof obj === 'string' ? obj : obj?.[lang] ?? obj?.cs ?? '')

export const DIVISIONS = {
  open: 'Open', women: 'Women', mix: 'Mix',
  'junior-open': 'Junioři Open', 'junior-women': 'Juniorky', 'junior-mix': 'Junioři Mix', u20: 'U20',
}
export const COMPS = {
  mcr: 'MČR', hmcr: 'Halové MČR', 'beach-mcr': 'Plážové MČR', junior: 'Juniorské MČR',
  kvali: 'Kvalifikace', eucf: 'Evropská liga (EUCF)', intl: 'Mezinárodní mistrovství', tournament: 'Mezinárodní turnaje',
}
export const SOURCES = {
  fujultimate: 'původní web fujultimate.cz',
  cau: 'czechultimate.cz',
  vysledky: 'vysledky.frisbee.cz',
  archiv: 'archiv starých výsledků ČAU',
}

export const results = [...resultsData.results].sort(
  (a, b) => b.year - a.year || (b.date || '').localeCompare(a.date || '') || a.place - b.place,
)

export const placeLabel = (r) => r.placeLabel || `${r.place}.`
export const medal = (p) => (p === 1 ? 'gold' : p === 2 ? 'silver' : p === 3 ? 'bronze' : null)
export const isDomesticTitle = (r) => r.place === 1 && ['mcr', 'hmcr', 'beach-mcr'].includes(r.comp)

export const titles = results.filter(isDomesticTitle)
export const medals = results.filter((r) => r.place <= 3 && r.comp !== 'kvali')

export const DAYS = ['neděle', 'pondělí', 'úterý', 'středa', 'čtvrtek', 'pátek', 'sobota']

export const fmtDate = (iso) => {
  if (!iso) return ''
  const [y, m, d] = iso.split('-').map(Number)
  return `${d}. ${m}. ${y}`
}

// ---------- Hráči: profily skládané ze sestav (lineups.json) a soupisek (rosters.json) ----------

export const lineups = lineupsData.lineups
export const slugify = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const canon = (name) => aliasData[name] || name
export const playerSlug = (name) => slugify(canon(name))
export const isMedal = (r) => r.place <= 3 && r.comp !== 'kvali'

function buildPlayers() {
  const map = new Map()
  const get = (name) => {
    const n = canon(name)
    const slug = slugify(n)
    if (!map.has(slug)) map.set(slug, { slug, name: n, nicks: new Set(), numbers: new Set(), rosters: [], apps: [], medals: { 1: 0, 2: 0, 3: 0 }, titles: 0, goals: 0, assists: 0, statApps: 0 })
    return map.get(slug)
  }
  for (const div of ['open', 'women']) {
    for (const [num, name, nick] of rostersData[div]) {
      const p = get(name)
      p.rosters.push(div)
      if (nick) p.nicks.add(nick)
      if (num) p.numbers.add(num)
    }
  }
  for (const r of results) {
    const lu = r.lineup && lineups[r.lineup]
    if (!lu) continue
    for (const [num, name, g, a] of lu.players) {
      const p = get(name)
      p.apps.push({ r, num, g, a, stats: lu.stats })
      if (num) p.numbers.add(num)
      if (lu.stats) { p.goals += g; p.assists += a; p.statApps++ }
      if (isMedal(r)) p.medals[r.place]++
      if (isDomesticTitle(r)) p.titles++
    }
  }
  return [...map.values()].map((p) => ({ ...p, nicks: [...p.nicks], numbers: [...p.numbers], medalCount: p.medals[1] + p.medals[2] + p.medals[3] }))
}

export const players = buildPlayers()
export const playerBySlug = Object.fromEntries(players.map((p) => [p.slug, p]))
