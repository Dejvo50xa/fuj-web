// Kompaktní zobrazení medailí: ● 2  ● 1  ● 3
export function Medals({ m, big = false }) {
  if (!m || m[1] + m[2] + m[3] === 0) return <small className="muted">–</small>
  return (
    <span className={`medals ${big ? 'big' : ''}`}>
      {[1, 2, 3].map((p) => m[p] > 0 && (
        <span key={p} className={`m m${p}`} title={['', 'zlato', 'stříbro', 'bronz'][p]}>{m[p]}</span>
      ))}
    </span>
  )
}
