import { useMemo } from 'react'
import {
  ArrowDownCircle,
  ArrowUpCircle,
  Landmark,
} from 'lucide-react'
import { BalanceTrendChart } from '../components/dashboard/BalanceTrendChart'
import { SpendingBreakdownChart } from '../components/dashboard/SpendingBreakdownChart'
import { SummaryCard } from '../components/dashboard/SummaryCard'
import { useFinanceStore } from '../store/useFinanceStore'
import { getBalanceTrend, getSpendingByCategory, getSummary } from '../utils/calculations'

export function Dashboard() {
  const role = useFinanceStore((state) => state.role)
  const transactions = useFinanceStore((state) => state.transactions)
  const summary = useMemo(() => getSummary(transactions), [transactions])
  const trendData = useMemo(() => getBalanceTrend(transactions, 30), [transactions])
  const spendingData = useMemo(() => getSpendingByCategory(transactions), [transactions])

  return (
    <div className="page-content">
      <section className="page-header">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>Dashboard</h1>
          <p className="page-subtitle">
            Your financial overview ·{' '}
            {role === 'Admin' ? 'Admin mode' : 'Viewer mode · Read only'}
          </p>
        </div>
      </section>

      <section className="summary-grid">
        <SummaryCard
          label="Total Balance"
          value={summary.totalBalance}
          trend="up"
          icon={<Landmark size={18} />}
          iconBg="purple"
        />
        <SummaryCard
          label="Income"
          value={summary.totalIncome}
          trend="up"
          icon={<ArrowUpCircle size={18} />}
          iconBg="teal"
        />
        <SummaryCard
          label="Expenses"
          value={summary.totalExpenses}
          trend="down"
          icon={<ArrowDownCircle size={18} />}
          iconBg="red"
        />
      </section>

      <section className="dashboard-grid">
        <BalanceTrendChart data={trendData} />
        <SpendingBreakdownChart data={spendingData} />
      </section>
    </div>
  )
}
