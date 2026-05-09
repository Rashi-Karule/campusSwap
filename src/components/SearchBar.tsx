interface SearchBarProps {
  value: string
  onChange: (v: string) => void
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="flex-1 flex items-center gap-2 bg-campus-surface border border-campus-border rounded-xl px-3 py-2 min-w-0">
      <svg className="w-4 h-4 text-campus-hint flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
      </svg>
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Search items, college, seller..."
        className="bg-transparent outline-none text-sm text-campus-text placeholder-campus-hint w-full"
      />
      {value && (
        <button onClick={() => onChange('')} className="text-campus-hint hover:text-campus-text transition-colors flex-shrink-0">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  )
}
