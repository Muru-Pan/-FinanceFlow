export function InsightCard({ icon, label, subtext, value, tone = 'purple' }) {
  return (
    <article className="card insight-card">
      <div className={`summary-icon summary-icon-${tone}`}>{icon}</div>
      <p className="eyebrow">{label}</p>
      <h3 className="summary-value">{value}</h3>
      <p className="muted-copy">{subtext}</p>
    </article>
  )
}
