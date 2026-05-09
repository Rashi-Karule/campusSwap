interface AmbassadorBannerProps {
  onApply: () => void
}

export default function AmbassadorBanner({ onApply }: AmbassadorBannerProps) {
  return (
    <div className="bg-campus-card border border-campus-border rounded-xl px-5 py-4 flex items-center justify-between gap-4 border-l-4 border-l-campus-green">
      <div className="flex-1 min-w-0">
        <p className="text-campus-green text-xs font-semibold uppercase tracking-widest mb-1">Campus Ambassador</p>
        <h3 className="text-campus-text font-semibold text-base mb-1">Represent your campus</h3>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {['Verified badge', 'Priority listing placement', 'Campus network visibility'].map(perk => (
            <span key={perk} className="text-campus-muted text-xs flex items-center gap-1">
              <span className="text-campus-green">✓</span> {perk}
            </span>
          ))}
        </div>
      </div>
      <button
        onClick={onApply}
        className="flex-shrink-0 bg-campus-green hover:bg-campus-green-mid text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors duration-150 whitespace-nowrap"
      >
        Apply now →
      </button>
    </div>
  )
}
