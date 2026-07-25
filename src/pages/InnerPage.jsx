import PageShell from '../components/PageShell.jsx'

export default function InnerPage({ eyebrow, title, subtitle, children }) {
  return (
    <PageShell eyebrow={eyebrow} title={title} subtitle={subtitle}>
      {children}
    </PageShell>
  )
}

export function ISection({ children, light, dark }) {
  const cls = dark ? 'section section--dark' : light ? 'section section--light' : 'section section--white'
  return <section className={cls}><div className="inner">{children}</div></section>
}

export function ISectionHead({ eyebrow, title, subtitle }) {
  return (
    <div className="section-head" style={{marginBottom:32}}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      {title && <h2>{title}</h2>}
      {subtitle && <p>{subtitle}</p>}
    </div>
  )
}
