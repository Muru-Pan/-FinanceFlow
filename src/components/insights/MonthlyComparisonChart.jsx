import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  formatCompactCurrency,
  formatCurrency,
  formatMonth,
} from '../../utils/formatters'
import { useFinanceStore } from '../../store/useFinanceStore'

function ComparisonTooltip({ active, label, payload }) {
  if (!active || !payload?.length) return null

  return (
    <div className="chart-tooltip">
      <p>{formatMonth(label)}</p>
      {payload.map((entry) => (
        <strong key={entry.dataKey}>
          {entry.name}: {formatCurrency(entry.value)}
        </strong>
      ))}
    </div>
  )
}

export function MonthlyComparisonChart({ data }) {
  const theme = useFinanceStore((state) => state.theme)
  const gridColor = theme === 'dark' ? '#2d3148' : '#cbd5e1'
  const axisColor = theme === 'dark' ? '#64748b' : '#64748b'
  const expenseColor = theme === 'dark' ? '#374151' : '#94a3b8'

  return (
    <article className="card chart-card">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Monthly Comparison</p>
          <h3>Income versus expenses over the last 6 months</h3>
        </div>
      </div>

      <div className="chart-frame">
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={data} barGap={10}>
            <CartesianGrid stroke={gridColor} strokeDasharray="4 4" vertical={false} />
            <XAxis
              dataKey="month"
              stroke={axisColor}
              tickFormatter={(value) => formatMonth(value)}
            />
            <YAxis
              stroke={axisColor}
              tickFormatter={(value) => formatCompactCurrency(value)}
              width={74}
            />
            <Tooltip content={<ComparisonTooltip />} />
            <Bar dataKey="income" name="Income" fill="#14b8a6" radius={[10, 10, 0, 0]} />
            <Bar
              dataKey="expenses"
              name="Expenses"
              fill={expenseColor}
              radius={[10, 10, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </article>
  )
}
