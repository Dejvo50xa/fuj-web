import { Link } from 'react-router-dom'
import { Page } from '../components/Page.jsx'

export default function NotFound() {
  return (
    <Page title="Stránka nenalezena">
      <p>Tahle stránka neexistuje – disk asi letěl mimo hřiště.</p>
      <p><Link to="/">Zpět na úvod</Link></p>
    </Page>
  )
}
