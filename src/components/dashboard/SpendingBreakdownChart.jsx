import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { categoryColorMap } from '../../utils/constants'
import { formatCurrency, formatPercentage } from '../../utils/formatters'

function SpendingTooltip({ active, payload }) {
  if (!active || !payload?.length) return null

  const item = payload[0].payload
  return (
    <div className="chart-tooltip">
      <p>{item.category}</p>
      <strong>{formatCurrency(item.total)}</strong>
    </div>
  )
}

export function SpendingBreakdownChart({ data }) {
  const visibleItems = data.slice(0, 5)

  return (
    <article className="card chart-card chart-card-narrow">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Spending Breakdown</p>
          <h3>Current month expense mix</h3>
        </div>
      </div>

      <div className="donut-layout">
        <div className="donut-chart">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={data}
                dataKey="total"
                nameKey="category"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={2}
                strokeWidth={0}
              >
                {data.map((entry) => (
                  <Cell
                    key={entry.category}
                    fill={categoryColorMap[entry.category]?.chart ?? '#64748b'}
                    stroke="transparent"
                  />
                ))}
              </Pie>
              <Tooltip content={<SpendingTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="legend-list">
          {visibleItems.map((item) => (
            <div className="legend-row" key={item.category}>
              <div className="legend-label">
                <span
                  className="legend-dot"
                  style={{ backgroundColor: categoryColorMap[item.category]?.chart }}
                />
                <span>{item.category}</span>
              </div>
              <div className="legend-value">
                <strong>{formatCurrency(item.total)}</strong>
                <span>{formatPercentage(item.percent)}</span>
              </div>
            </div>
          ))}
          {data.length > 5 ? (
            <button className="ghost-link" type="button">
              +{data.length - 5} more categories
            </button>
          ) : null}
        </div>
      </div>
    </article>
  )
}
