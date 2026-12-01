import { COMPS, DIVISIONS, fmtDate, medal, placeLabel } from '../lib.js'

export function ResultRow({ r }) {
  const m = medal(r.place)
  return (
    <li className="result-row">
      <span className={`place ${m || ''}`}>{placeLabel(r)}</span>
      <span className="what">
        <strong>{r.event}</strong> · {DIVISIONS[r.division] || r.division}
        {r.team !== 'F.U.J.' && <em> ({r.team})</em>}
        <small>{[r.date ? fmtDate(r.date) : r.year, r.location, COMPS[r.comp]].filter(Boolean).join(' · ')}</small>
      </span>
    </li>
  )
}
