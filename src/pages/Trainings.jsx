import { Link } from 'react-router-dom'
import { Page } from '../components/Page.jsx'
import { NextTraining, currentSeason } from '../components/NextTraining.jsx'
import data from '../data/trainings.json'
import club from '../data/club.json'
import { DAYS } from '../lib.js'

export default function Trainings() {
  const active = currentSeason().id
  return (
    <Page title="Kdy & Kde">
      <NextTraining />
      {[...data.seasons].sort((a, b) => (b.id === active) - (a.id === active)).map((s) => (
        <section key={s.id} className={s.id === active ? 'season active' : 'season'}>
          <h2>{s.title} <small>({s.period}){s.id === active && ' · právě probíhá'}</small></h2>
          <div className="slots">
            {s.slots.map((t, i) => (
              <div className="slot" key={i}>
                <span className="day">{DAYS[t.day]}</span>
                <strong>{t.from}–{t.to}</strong>
                <span>{t.group}</span>
                <a href={t.map} target="_blank" rel="noreferrer">📍 {t.place}</a>
                {t.note && <small>{t.note}</small>}
              </div>
            ))}
          </div>
        </section>
      ))}
      <p className="muted">Trénink může být zrušen kvůli velmi špatnému počasí nebo z jiného vážného důvodu.</p>

      <h2>Cena a platba</h2>
      <p>Jednotlivý trénink <strong>{data.price.single} {data.price.currency}</strong>. První {data.price.freeTrials} tréninky pro nováčky zdarma. {data.price.payment}</p>

      <h2>Trenéři</h2>
      <ul>{data.coaches.map((c) => <li key={c.group}><strong>{c.group}:</strong> {c.names}</li>)}</ul>

      <p>Dotazy: <a href={`mailto:${club.emails.info}`}>{club.emails.info}</a> · <Link to="/nabor/">Přidej se k nám!</Link></p>
    </Page>
  )
}
