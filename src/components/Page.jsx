import { useEffect } from 'react'

// Společný layout podstránky ve stylu Twenty Seventeen: nadpis vlevo, obsah vpravo.
export function Page({ title, children, wide = false }) {
  useEffect(() => { document.title = `${title} – Flying Ultimate Junta` }, [title])
  return (
    <article className={`page ${wide ? 'page-wide' : ''}`}>
      <div className="wrap">
        <header className="entry-header"><h1 className="entry-title">{title}</h1></header>
        <div className="entry-content">{children}</div>
      </div>
    </article>
  )
}
