interface TrendingTagsProps {
  tags: string[]
  onTagClick: (tag: string) => void
}

export default function TrendingTags({ tags, onTagClick }: TrendingTagsProps) {
  return (
    <div className="flex items-center gap-3 flex-wrap">
      <span className="text-campus-hint text-sm flex-shrink-0">Trending on campus:</span>
      <div className="flex gap-2 flex-wrap">
        {tags.map(tag => (
          <button
            key={tag}
            onClick={() => onTagClick(tag)}
            className="text-xs px-3 py-1 rounded-full bg-campus-surface border border-campus-border text-campus-muted hover:border-campus-green hover:text-campus-green transition-all duration-150 font-medium"
          >
            #{tag}
          </button>
        ))}
      </div>
    </div>
  )
}
