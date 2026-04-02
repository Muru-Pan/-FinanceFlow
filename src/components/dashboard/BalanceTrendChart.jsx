import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  formatCompactCurrency,
  formatCurrency,
  formatDate,
} from '../../utils/formatters'
import { useFinanceStore } from '../../store/useFinanceStore'

function TrendTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null

  return (
    <div className="chart-tooltip">
      <p>{formatDate(label)}</p>
      <strong>{formatCurrency(payload[0].value)}</strong>
    </div>
  )
}

export function BalanceTrendChart({ data }) {
  const theme = useFinanceStore((state) => state.theme)
  const gridColor = theme === 'dark' ? '#2d3148' : '#cbd5e1'
  const axisColor = theme === 'dark' ? '#64748b' : '#64748b'

  return (
    <article className="card chart-card chart-card-wide">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Balance Trend</p>
          <h3>Cumulative balance over the last 30 days</h3>
        </div>
      </div>

      <div className="chart-frame">
        <ResponsiveContainer width="100%" height={320}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="balanceFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7c6ff7" stopOpacity={0.45} />
                <stop offset="95%" stopColor="#7c6ff7" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke={gridColor} strokeDasharray="4 4" vertical={false} />
            <XAxis
              dataKey="date"
              stroke={axisColor}
              tickFormatter={(value) =>
                new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
              }
            />
            <YAxis
              stroke={axisColor}
              tickFormatter={(value) => formatCompactCurrency(value)}
              width={74}
            />
            <Tooltip content={<TrendTooltip />} />
            <Area
              type="monotone"
              dataKey="balance"
              stroke="#7c6ff7"
              fill="url(#balanceFill)"
              strokeWidth={3}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </article>
  )
}
