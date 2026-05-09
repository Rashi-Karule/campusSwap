type Category = 'all' | 'books' | 'electronics' | 'cycle' | 'rideshare' | 'lostfound'

interface FilterBarProps {
  active: Category
  onChange: (c: Category) => void
  counts: Record<string, number>
}

const filters: { key: Category; label: string; icon: string }[] = [
  { key: 'all',        label: 'All',            icon: '◈' },
  { key: 'books',      label: 'Books',          icon: '📚' },
  { key: 'electronics',label: 'Electronics',    icon: '💻' },
  { key: 'cycle',      label: 'Cycles & stuff', icon: '🚲' },
  { key: 'rideshare',  label: 'Rideshare',      icon: '🚗' },
  { key: 'lostfound',  label: 'Lost & Found',   icon: '🔍' },
]

export default function FilterBar({ active, onChange, counts }: FilterBarProps) {
  return (
    <div className="flex gap-2 flex-wrap">
      {filters.map(f => {
        const count = f.key === 'all' ? counts['all'] : (counts[f.key] ?? 0)
        const isActive = active === f.key
        return (
          <button
            key={f.key}
            onClick={() => onChange(f.key)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-150 border ${
              isActive
                ? 'bg-campus-green text-white border-campus-green shadow-sm'
                : 'bg-campus-card text-campus-muted border-campus-border hover:border-campus-hint hover:text-campus-text'
            }`}
          >
            <span className="text-xs">{f.icon}</span>
            {f.label}
            <span className={`text-xs px-1.5 py-0.5 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-campus-surface text-campus-hint'}`}>
              {count}
            </span>
          </button>
        )
      })}
    </div>
  )
}
