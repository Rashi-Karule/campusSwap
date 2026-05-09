interface StatsBarProps {
  activeListings: number
}

export default function StatsBar({ activeListings }: StatsBarProps) {
  const stats = [
    { label: 'Active listings', value: String(activeListings), color: 'text-campus-green' },
    { label: 'Colleges',        value: '23',    color: 'text-campus-blue' },
    { label: 'Avg saved',       value: '₹5k+',  color: 'text-campus-amber' },
    { label: 'ID verified',     value: '100%',  color: 'text-campus-green' },
  ]
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {stats.map(s => (
        <div key={s.label} className="bg-campus-card border border-campus-border rounded-xl px-4 py-3">
          <p className="text-campus-hint text-xs mb-0.5">{s.label}</p>
          <p className={`text-xl font-semibold ${s.color}`}>{s.value}</p>
        </div>
      ))}
    </div>
  )
}
