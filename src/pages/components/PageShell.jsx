import './PageShell.css'

export default function PageShell({ eyebrow, title, subtitle, children }) {
  return (
    <div className="page-wrap">
      <div className="page-hero">
        <div className="page-hero-inner">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </div>
      {children}
    </div>
  )
}
