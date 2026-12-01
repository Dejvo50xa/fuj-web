import { Fragment, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Page } from '../components/Page.jsx'
import { COMPS, DIVISIONS, SOURCES, fmtDate, lineups, medal, placeLabel, playerSlug, results } from '../lib.js'

// NOVÁ SEKCE: interaktivní archiv výsledků 2004–dnes (filtry, statistiky, graf, export CSV).
const minYear = Math.min(...results.map((r) => r.year))
const maxYear = Math.max(...results.map((r) => r.year))

export default function ResultsArchive() {
  const [div, setDiv] = useState('all')
  const [comp, setComp] = useState('all')
  const [from, setFrom] = useState(minYear)
  const [medalF, setMedalF] = useState('all')
  const [showKvali, setShowKvali] = useState(false)
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(() => new Set())
  const toggle = (i) => setOpen((s) => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n })

  const baseRows = useMemo(() => results.filter((r) =>
    (div === 'all' || r.division === div || (div === 'junior' && /junior|u20/.test(r.division))) &&
    (comp === 'all' || r.comp === comp) &&
    r.year >= from &&
    (showKvali || r.comp !== 'kvali' || comp === 'kvali') &&
    (!q || `${r.event} ${r.location} ${r.team} ${r.note} ${r.lineup ? lineups[r.lineup].players.map((p) => p[1]).join(' ') : ''}`.toLowerCase().includes(q.toLowerCase()))
  ), [div, comp, from, showKvali, q])
  const rows = useMemo(() => baseRows.filter((r) => medalF === 'all' || (medalF === 'any' ? r.place <= 3 : r.place === +medalF)), [baseRows, medalF])

  const count = (p) => baseRows.filter((r) => r.place === p).length
  const byYear = useMemo(() => {
    const m = {}
    rows.forEach((r) => {
      if (r.place > 3) return
      m[r.year] ??= { 1: 0, 2: 0, 3: 0 }
      m[r.year][r.place]++
    })
    return m
  }, [rows])
  const maxBar = Math.max(1, ...Object.values(byYear).map((v) => v[1] + v[2] + v[3]))

  const exportCsv = () => {
    const head = ['rok', 'datum', 'akce', 'místo konání', 'soutěž', 'divize', 'umístění', 'tým', 'poznámka', 'zdroj']
    const lines = rows.map((r) => [r.year, r.date || '', r.event, r.location || '', COMPS[r.comp], DIVISIONS[r.division], placeLabel(r), r.team, r.note || '', r.url || SOURCES[r.source]]
      .map((v) => `"${String(v).replaceAll('"', '""')}"`).join(','))
    const blob = new Blob(['﻿' + [head.join(','), ...lines].join('\n')], { type: 'text/csv;charset=utf-8' })
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: 'fuj-vysledky.csv' })
    a.click()
  }

  return (
    <Page title="Archiv výsledků" wide>
      <p className="lead">Kompletní přehled výsledků F.U.J. od prvních titulů v roce 2004 po současnost – domácí mistrovství, halové a plážové MČR, junioři, Evropská liga a mezinárodní turnaje.</p>

      <div className="medal-strip">
        {[[1, 'gold', 'zlato'], [2, 'silver', 'stříbro'], [3, 'bronze', 'bronz']].map(([p, cls, label]) => (
          <button key={p} className={`${cls} ${medalF === String(p) ? 'on' : ''}`} onClick={() => setMedalF(medalF === String(p) ? 'all' : String(p))} title="Kliknutím vyfiltruješ">
            <strong>{count(p)}</strong><span>{label}</span>
          </button>
        ))}
        <div><strong>{rows.length}</strong><span>záznamů</span></div>
      </div>

      <div className="filters">
        <label>Divize
          <select value={div} onChange={(e) => setDiv(e.target.value)}>
            <option value="all">Vše</option><option value="open">Open</option><option value="women">Women</option>
            <option value="mix">Mix</option><option value="junior">Junioři / U20</option>
          </select>
        </label>
        <label>Soutěž
          <select value={comp} onChange={(e) => setComp(e.target.value)}>
            <option value="all">Vše</option>
            {Object.entries(COMPS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </label>
        <label>Od roku
          <select value={from} onChange={(e) => setFrom(+e.target.value)}>
            {Array.from({ length: maxYear - minYear + 1 }, (_, i) => minYear + i).map((y) => <option key={y}>{y}</option>)}
          </select>
        </label>
        <label className="grow">Hledat
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Písek, EUCF, 3SB, jméno hráče…" />
        </label>
        <label>Medaile
          <select value={medalF} onChange={(e) => setMedalF(e.target.value)}>
            <option value="all">Vše</option><option value="any">Jakákoli medaile</option>
            <option value="1">🥇 Zlato</option><option value="2">🥈 Stříbro</option><option value="3">🥉 Bronz</option>
          </select>
        </label>
        <label className="check"><input type="checkbox" checked={showKvali} onChange={(e) => setShowKvali(e.target.checked)} /> i kvalifikace</label>
        <button className="button ghost" onClick={exportCsv}>Export CSV</button>
      </div>

      <figure className="chart" aria-label="Medaile podle let">
        <figcaption>Medaile podle let</figcaption>
        <div className="bars">
          {Array.from({ length: maxYear - Math.max(from, 2014) + 1 }, (_, i) => Math.max(from, 2014) + i).map((y) => {
            const v = byYear[y] || { 1: 0, 2: 0, 3: 0 }
            return (
              <div className="bar" key={y} title={`${y}: ${v[1]}× zlato, ${v[2]}× stříbro, ${v[3]}× bronz`}>
                <div className="stack" style={{ height: `${((v[1] + v[2] + v[3]) / maxBar) * 100}%` }}>
                  {[1, 2, 3].map((p) => v[p] > 0 && <span key={p} className={medal(p)} style={{ flex: v[p] }} />)}
                </div>
                <span className="lbl">{String(y).slice(2)}</span>
              </div>
            )
          })}
        </div>
      </figure>

      <div className="table-scroll">
        <table className="results-table full">
          <thead><tr><th>Rok</th><th>Umístění</th><th>Akce</th><th>Divize</th><th>Tým</th><th>Poznámka</th><th>Sestava</th><th>Zdroj</th></tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <Fragment key={i}>
              <tr>
                <td>{r.date ? fmtDate(r.date) : r.year}</td>
                <td><span className={`place ${medal(r.place) || ''}`}>{placeLabel(r)}</span></td>
                <td><strong>{r.event}</strong>{r.location && <small> · {r.location}</small>}</td>
                <td>{DIVISIONS[r.division]}</td>
                <td>{r.team}</td>
                <td className="note">{r.note}</td>
                <td>{r.lineup ? <button className="link-btn" aria-expanded={open.has(i)} onClick={() => toggle(i)}>{open.has(i) ? 'skrýt' : `${lineups[r.lineup].players.length} hráčů${lineups[r.lineup].partial ? ' *' : ''}`}</button> : <small className="muted">–</small>}</td>
                <td>{r.url ? <a href={r.url} target="_blank" rel="noreferrer">{SOURCES[r.source]}</a> : <small>{SOURCES[r.source]}</small>}</td>
              </tr>
              {open.has(i) && (
                <tr className="lineup-row"><td colSpan={8}>
                  {lineups[r.lineup].partial && <p className="muted">* Neúplná sestava – obnovena jen z karet hráčů, které se zachovaly v archivu.</p>}
                  <ul className="lineup">
                    {lineups[r.lineup].players.map(([n, name, g, a]) => (
                      <li key={name}><span className="num">{n || ''}</span><Link to={`/hrac/${playerSlug(name)}/`}>{name}</Link>{lineups[r.lineup].stats && <small> {g}+{a}</small>}</li>
                    ))}
                  </ul>
                </td></tr>
              )}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted">Chybí výsledek nebo je něco špatně? Napiš na <a href="mailto:info@fujultimate.cz">info@fujultimate.cz</a>. Data jsou v <code>src/data/results.json</code>.</p>
    </Page>
  )
}
