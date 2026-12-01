import { Link, useParams } from 'react-router-dom'
import { Page } from '../components/Page.jsx'
import { COMPS, DIVISIONS, fmtDate, isMedal, medal, placeLabel, playerBySlug } from '../lib.js'
import NotFound from './NotFound.jsx'

// NOVÁ STRÁNKA: profil hráče – kde všude nastoupil, medaile, góly a asistence.
export default function PlayerProfile() {
  const { slug } = useParams()
  const p = playerBySlug[slug]
  if (!p) return <NotFound />

  const divs = [...new Set(p.apps.map((x) => x.r.division))]
  const firstYear = p.apps.length ? Math.min(...p.apps.map((x) => x.r.year)) : null

  return (
    <Page title="Profil hráče" wide>
      <div className="profile-head">
        <div>
          <h2 className="profile-name">{p.name}</h2>
          <p className="muted">
            {p.nicks.length > 0 && <>„{p.nicks.join('“, „')}“ · </>}
            {p.numbers.length > 0 && <>č. {p.numbers.join(', ')} · </>}
            {p.rosters.length > 0 ? `soupiska ${p.rosters.map((r) => (r === 'open' ? 'Open' : 'Women')).join(' + ')}` : 'není na aktuální soupisce'}
          </p>
        </div>
      </div>

      <div className="medal-strip">
        <div className="gold"><strong>{p.medals[1]}</strong><span>zlato</span></div>
        <div className="silver"><strong>{p.medals[2]}</strong><span>stříbro</span></div>
        <div className="bronze"><strong>{p.medals[3]}</strong><span>bronz</span></div>
        <div><strong>{p.apps.length}</strong><span>turnajů</span></div>
        {p.statApps > 0 && <div><strong>{p.goals}+{p.assists}</strong><span>góly + asistence</span></div>}
        {p.titles > 0 && <div><strong>{p.titles}×</strong><span>mistr ČR</span></div>}
      </div>

      {p.apps.length === 0 ? (
        <p>Zatím nemáme žádnou sestavu, ve které by {p.name} figuroval/a. Sestavy máme od halové sezóny 2023/24 – starší doplníme.</p>
      ) : (
        <>
          <p className="muted">Za F.U.J. od {firstYear} · divize: {divs.map((d) => DIVISIONS[d]).join(', ')}</p>
          <div className="table-scroll">
            <table className="results-table full">
              <thead><tr><th>Datum</th><th>Umístění</th><th>Akce</th><th>Divize</th><th>Tým</th><th>#</th><th>G</th><th>A</th></tr></thead>
              <tbody>
                {p.apps.map(({ r, num, g, a, stats }, i) => (
                  <tr key={i} className={isMedal(r) ? 'is-medal' : ''}>
                    <td>{r.date ? fmtDate(r.date) : r.year}</td>
                    <td><span className={`place ${isMedal(r) ? medal(r.place) : ''}`}>{placeLabel(r)}</span></td>
                    <td><strong>{r.event}</strong>{r.location && <small> · {r.location}</small>}<br /><small>{COMPS[r.comp]}</small></td>
                    <td>{DIVISIONS[r.division]}</td>
                    <td>{r.team}</td>
                    <td>{num || '–'}</td>
                    <td>{stats ? g : '–'}</td>
                    <td>{stats ? a : '–'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted">Medaile se počítají z mistrovství a mezinárodních turnajů, ne z kvalifikací. G/A jen tam, kde turnaj vedl statistiky.</p>
        </>
      )}
      <p><Link to="/hraci/">← Všichni hráči</Link></p>
    </Page>
  )
}
