import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Page } from '../components/Page.jsx'
import { Medals } from '../components/Medals.jsx'
import rosters from '../data/rosters.json'
import { playerBySlug, playerSlug, players } from '../lib.js'
import NotFound from './NotFound.jsx'

const LABELS = { open: 'Open', women: 'Women' }
const SORTS = {
  medals: { label: 'medailí', fn: (a, b) => b.medals[1] - a.medals[1] || b.medalCount - a.medalCount || b.apps.length - a.apps.length },
  apps: { label: 'turnajů', fn: (a, b) => b.apps.length - a.apps.length || b.medalCount - a.medalCount },
  points: { label: 'bodů (G+A)', fn: (a, b) => b.goals + b.assists - (a.goals + a.assists) },
  name: { label: 'jména', fn: (a, b) => a.name.split(' ').at(-1).localeCompare(b.name.split(' ').at(-1), 'cs') },
}

export default function Players() {
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('medals')
  const [medalF, setMedalF] = useState('all')
  const rows = useMemo(
    () => players
      .filter((p) => `${p.name} ${p.nicks.join(' ')} ${p.numbers.join(' ')}`.toLowerCase().includes(q.toLowerCase()))
      .filter((p) => medalF === 'all' || (medalF === 'any' ? p.medalCount > 0 : p.medals[medalF] > 0))
      .sort(['1', '2', '3'].includes(medalF) ? (a, b) => b.medals[medalF] - a.medals[medalF] || SORTS[sort].fn(a, b) : SORTS[sort].fn),
    [q, sort, medalF],
  )
  return (
    <Page title="Hráči" wide>
      <div className="cards">
        {Object.keys(LABELS).map((d) => (
          <Link key={d} to={`/list/${d}/`} className="card">
            <h2>{LABELS[d]}</h2>
            <p>aktuální soupiska · {rosters[d].length} hráč{d === 'women' ? 'ek' : 'ů'}</p>
          </Link>
        ))}
      </div>

      <h2>Všichni hráči a hráčky <small>({rows.length}{rows.length !== players.length ? ` z ${players.length}` : ''})</small></h2>
      <p className="muted">Klikni na jméno a uvidíš, kde všude hráč/ka za F.U.J. nastoupil/a a kolik má medailí. Sestavy máme od halové sezóny 2023/24 (oficiální výsledky ČAU a jejich archiv).</p>
      <div className="filters">
        <label className="grow">Hledat<input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Jméno, přezdívka nebo číslo…" /></label>
        <label>Medaile
          <select value={medalF} onChange={(e) => setMedalF(e.target.value)}>
            <option value="all">Všichni</option><option value="any">Kdo má medaili</option>
            <option value="1">🥇 Má zlato</option><option value="2">🥈 Má stříbro</option><option value="3">🥉 Má bronz</option>
          </select>
        </label>
        <label>Řadit podle
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            {Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </label>
      </div>
      <div className="table-scroll">
        <table className="roster players-table">
          <thead><tr><th>Hráč</th><th>Soupiska</th><th>Turnaje</th><th>Medaile</th><th>G</th><th>A</th></tr></thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.slug}>
                <td><Link to={`/hrac/${p.slug}/`}>{p.name}</Link>{p.nicks[0] && <small> „{p.nicks[0]}“</small>}</td>
                <td>{p.rosters.map((r) => LABELS[r]).join(', ') || <small>–</small>}</td>
                <td>{p.apps.length || '–'}</td>
                <td><Medals m={p.medals} /></td>
                <td>{p.statApps ? p.goals : '–'}</td>
                <td>{p.statApps ? p.assists : '–'}</td>
              </tr>
            ))}
          </tbody>
        </table>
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
        <thead><tr><th>#</th><th>Hráč</th><th>Přezdívka</th><th>Medaile</th></tr></thead>
        <tbody>
          {rows.map(([n, name, nick], i) => {
            const p = playerBySlug[playerSlug(name)]
            return (
              <tr key={i}>
                <td className="num">{n || '–'}</td>
                <td><Link to={`/hrac/${playerSlug(name)}/`}>{name}</Link></td>
                <td>{nick || '–'}</td>
                <td><Medals m={p?.medals} /></td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </Page>
  )
}
