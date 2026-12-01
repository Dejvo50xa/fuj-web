import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Page } from '../components/Page.jsx'
import rosters from '../data/rosters.json'
import NotFound from './NotFound.jsx'

const LABELS = { open: 'Open', women: 'Women' }

export default function Players() {
  return (
    <Page title="Hráči">
      <div className="cards">
        {Object.keys(LABELS).map((d) => (
          <Link key={d} to={`/list/${d}/`} className="card">
            <h2>{LABELS[d]}</h2>
            <p>{rosters[d].length} hráč{d === 'women' ? 'ek' : 'ů'}</p>
          </Link>
        ))}
      </div>
    </Page>
  )
}

export function Roster() {
  const { division } = useParams()
  const [q, setQ] = useState('')
  const list = rosters[division]
  if (!list) return <NotFound />
  const rows = list.filter(([n, name, nick]) => `${n} ${name} ${nick}`.toLowerCase().includes(q.toLowerCase()))
  return (
    <Page title={LABELS[division]}>
      <input className="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Hledat jméno, přezdívku nebo číslo…" />
      <table className="roster">
        <thead><tr><th>#</th><th>Hráč</th><th>Přezdívka</th></tr></thead>
        <tbody>
          {rows.map(([n, name, nick], i) => (
            <tr key={i}><td className="num">{n || '–'}</td><td>{name}</td><td>{nick || '–'}</td></tr>
          ))}
        </tbody>
      </table>
    </Page>
  )
}
