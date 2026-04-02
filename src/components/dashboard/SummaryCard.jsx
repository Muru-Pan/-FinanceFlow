import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { formatCurrency } from '../../utils/formatters'

export function SummaryCard({ label, value, trend, icon, iconBg }) {
  return (
    <article className="card summary-card">
      <div className="summary-card-header">
        <div className={`summary-icon summary-icon-${iconBg}`}>{icon}</div>
        <div
          className={`trend-indicator ${
            trend === 'down' ? 'trend-indicator-down' : 'trend-indicator-up'
          }`}
        >
          {trend === 'down' ? <ArrowDownRight size={16} /> : <ArrowUpRight size={16} />}
        </div>
      </div>
      <p className="eyebrow">{label}</p>
      <h3 className="summary-value">{formatCurrency(value)}</h3>
    </article>
  )
}
