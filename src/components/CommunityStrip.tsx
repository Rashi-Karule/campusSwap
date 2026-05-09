import type { Community } from '../types/listing'

interface CommunityStripProps {
  communities: Community[]
  onJoin: (name: string) => void
}

const categoryColors: Record<string, string> = {
  Tech:        'bg-campus-blue-lt text-campus-blue',
  Arts:        'bg-campus-purple-lt text-campus-purple',
  Business:    'bg-campus-amber-lt text-campus-amber',
  Design:      'bg-campus-coral-lt text-campus-coral',
  Literature:  'bg-campus-green-lt text-campus-green-dk',
}

export default function CommunityStrip({ communities, onJoin }: CommunityStripProps) {
  return (
    <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
      {communities.map(c => (
        <div
          key={c.id}
          className="flex-shrink-0 w-44 bg-campus-card border border-campus-border rounded-xl p-4 card-hover flex flex-col gap-2"
        >
          <div className="text-2xl">{c.emoji}</div>
          <div>
            <p className="text-campus-text text-sm font-medium leading-tight">{c.name}</p>
            <p className="text-campus-hint text-xs mt-0.5">{c.college}</p>
          </div>
          <div className="flex items-center justify-between mt-auto">
            <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${categoryColors[c.category] ?? 'bg-campus-surface text-campus-muted'}`}>
              {c.members} members
            </span>
            <button
              onClick={() => onJoin(c.name)}
              className="text-campus-green text-xs font-semibold hover:text-campus-green-dk transition-colors"
            >
              Join →
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
