import type { FilterType } from '../../types/todo'
import styles from './TodoFilter.module.css'

interface Props {
  filter: FilterType
  setFilter: (f: FilterType) => void
  activeCount: number
  completedCount: number
  onClearCompleted: () => void
}

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'すべて', value: 'all' },
  { label: '未完了', value: 'active' },
  { label: '完了済み', value: 'completed' },
]

export function TodoFilter({
  filter,
  setFilter,
  activeCount,
  completedCount,
  onClearCompleted,
}: Props) {
  return (
    <div className={styles.footer}>
      <span className={styles.count}>
        残り <strong>{activeCount}</strong> 件
      </span>
      <div className={styles.filters} role="group" aria-label="フィルター">
        {FILTERS.map(({ label, value }) => (
          <button
            key={value}
            className={`${styles.filterButton} ${filter === value ? styles.active : ''}`}
            onClick={() => setFilter(value)}
            aria-pressed={filter === value}
          >
            {label}
          </button>
        ))}
      </div>
      {completedCount > 0 && (
        <button className={styles.clearButton} onClick={onClearCompleted}>
          完了済みを削除
        </button>
      )}
    </div>
  )
}
