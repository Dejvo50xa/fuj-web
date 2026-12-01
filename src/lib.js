import { createContext, useContext } from 'react'
import resultsData from './data/results.json'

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
