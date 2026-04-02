import { useMemo } from 'react'
import {
  PiggyBank,
  ReceiptText,
  TrendingDown,
  WalletCards,
} from 'lucide-react'
import { InsightCard } from '../components/insights/InsightCard'
import { MonthlyComparisonChart } from '../components/insights/MonthlyComparisonChart'
import { categoryColorMap } from '../utils/constants'
import {
  formatCurrency,
  formatPercentage,
} from '../utils/formatters'
import { useFinanceStore } from '../store/useFinanceStore'
import {
  getInsights,
  getMonthlyComparison,
  getSpendingByCategory,
} from '../utils/calculations'

export function Insights() {
  const transactions = useFinanceStore((state) => state.transactions)
  const insights = useMemo(() => getInsights(transactions), [transactions])
  const monthlyComparison = useMemo(
    () => getMonthlyComparison(transactions, 6),
    [transactions],
  )
  const spendingByCategory = useMemo(
    () => getSpendingByCategory(transactions),
    [transactions],
  )

  return (
    <div className="page-content">
      <section className="page-header">
        <div>
          <p className="eyebrow">Insights</p>
          <h1>Insights</h1>
          <p className="page-subtitle">Financial analysis and observations</p>
        </div>
      </section>

      <section className="insight-grid">
        <InsightCard
          icon={<WalletCards size={18} />}
          label="Top Spending"
          subtext={insights.topCategory.category}
          value={formatCurrency(insights.topCategory.total)}
          tone="purple"
        />
        <InsightCard
          icon={<TrendingDown size={18} />}
          label="Monthly Change"
          subtext="vs last month expenses"
          value={formatPercentage(insights.monthlyChange)}
          tone={insights.monthlyChange > 0 ? 'red' : 'teal'}
        />
        <InsightCard
          icon={<PiggyBank size={18} />}
          label="Savings Rate"
          subtext="of income this month"
          value={formatPercentage(insights.savingsRate)}
          tone="teal"
        />
        <InsightCard
          icon={<ReceiptText size={18} />}
          label="Avg Daily Spend"
          subtext="across all expense days"
          value={formatCurrency(insights.avgDailySpend)}
          tone="amber"
        />
      </section>

      <MonthlyComparisonChart data={monthlyComparison} />

      <section className="card category-bars">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Category Spend</p>
            <h3>Current month expense categories</h3>
          </div>
        </div>

        <div className="category-list">
          {spendingByCategory.map((item) => (
            <div className="category-bar-row" key={item.category}>
              <div className="category-bar-header">
                <span>{item.category}</span>
                <strong>{formatCurrency(item.total)}</strong>
              </div>
              <div className="category-bar-track">
                <div
                  className="category-bar-fill"
                  style={{
                    width: `${item.percent}%`,
                    backgroundColor: categoryColorMap[item.category]?.chart,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
