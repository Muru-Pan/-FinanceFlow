import { categoryColorMap } from '../../utils/constants'

export function Badge({ category }) {
  const badgeClass = categoryColorMap[category]?.badge ?? 'badge-slate'

  return <span className={`badge ${badgeClass}`}>{category}</span>
}
