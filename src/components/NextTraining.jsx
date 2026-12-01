import { Link } from 'react-router-dom'
import data from '../data/trainings.json'
import { DAYS } from '../lib.js'

// Nová funkce: spočítá nejbližší trénink podle dnešního data a aktuální sezóny.
export function currentSeason(now = new Date()) {
  const indoor = data.indoorMonths.includes(now.getMonth() + 1)
  return data.seasons.find((s) => s.id === (indoor ? 'indoor' : 'outdoor'))
}

export function nextSlots(now = new Date()) {
  const season = currentSeason(now)
  const summer = [7, 8].includes(now.getMonth() + 1)
  return season.slots
    .filter((s) => !(summer && /červenci a srpnu/.test(s.note || '')))
    .map((s) => {
      const d = new Date(now)
      const [h, m] = s.from.split(':').map(Number)
      let diff = (s.day - now.getDay() + 7) % 7
      d.setDate(now.getDate() + diff)
      d.setHours(h, m, 0, 0)
      if (d < now) d.setDate(d.getDate() + 7)
      return { ...s, when: d }
    })
    .sort((a, b) => a.when - b.when)
}

export function NextTraining() {
  const [next] = nextSlots()
  if (!next) return null
  const today = new Date().toDateString() === next.when.toDateString()
  return (
    <aside className="next-training">
      <span className="eyebrow">Nejbližší trénink</span>
      <strong>{today ? 'Dnes' : DAYS[next.when.getDay()]} {next.when.getDate()}. {next.when.getMonth() + 1}. · {next.from}–{next.to}</strong>
      <span>{next.group} – <a href={next.map} target="_blank" rel="noreferrer">{next.place}</a></span>
      <Link to="/treninky/">Všechny tréninky →</Link>
    </aside>
  )
}
