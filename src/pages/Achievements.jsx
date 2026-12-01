import { Link } from 'react-router-dom'
import { Page } from '../components/Page.jsx'
import { COMPS, DIVISIONS, placeLabel, results, titles } from '../lib.js'

// Kopie původní stránky „Úspěchy a výsledky“ (tabulka po letech) + nová Síň slávy nahoře.
export default function Achievements() {
  const years = [...new Set(results.map((r) => r.year))]
  return (
    <Page title="Úspěchy a výsledky">
      <section className="hall">
        <h2>Síň slávy – mistři ČR</h2>
        <ul className="titles">
          {titles.map((r, i) => (
            <li key={i}>
              <span className="yr">{r.year}</span>
              <span>{COMPS[r.comp]} {DIVISIONS[r.division]}{r.team !== 'F.U.J.' && <em> jako {r.team}</em>}</span>
            </li>
          ))}
        </ul>
        <p><Link to="/vysledky/" className="button">Interaktivní archiv s filtry →</Link></p>
      </section>

      {years.map((y) => (
        <section key={y}>
          <h3>{y}</h3>
          <table className="results-table">
            <tbody>
              {results.filter((r) => r.year === y && r.comp !== 'kvali').map((r, i) => (
                <tr key={i}>
                  <td className="p">{placeLabel(r)} místo</td>
                  <td>{r.event}{r.location ? ` – ${r.location}` : ''}</td>
                  <td>{DIVISIONS[r.division]}{r.team !== 'F.U.J.' ? ` (${r.team})` : ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </Page>
  )
}
