import type { StudentProject } from '../types/listing'

interface ProjectCardProps {
  project: StudentProject
  onView: (title: string) => void
}

const categoryIcon: Record<StudentProject['category'], string> = {
  web:      '🌐',
  app:      '📱',
  ai:       '🤖',
  hardware: '⚙️',
  other:    '✨',
}

const techColors: Record<string, string> = {
  React:         'bg-campus-green-lt text-campus-green-dk',
  'Node.js':     'bg-campus-green-lt text-campus-green-dk',
  Firebase:      'bg-campus-amber-lt text-campus-amber',
  Flutter:       'bg-campus-blue-lt text-campus-blue',
  Supabase:      'bg-campus-green-lt text-campus-green-dk',
  FCM:           'bg-campus-purple-lt text-campus-purple',
  'React Native':'bg-campus-blue-lt text-campus-blue',
  FastAPI:       'bg-campus-green-lt text-campus-green-dk',
  Mapbox:        'bg-campus-purple-lt text-campus-purple',
  'Next.js':     'bg-campus-surface text-campus-muted',
  PostgreSQL:    'bg-campus-blue-lt text-campus-blue',
  Tailwind:      'bg-campus-blue-lt text-campus-blue',
  Vue:           'bg-campus-green-lt text-campus-green-dk',
  Express:       'bg-campus-surface text-campus-muted',
  MongoDB:       'bg-campus-green-lt text-campus-green-dk',
  TypeScript:    'bg-campus-blue-lt text-campus-blue',
}

export default function ProjectCard({ project, onView }: ProjectCardProps) {
  const visibleStack = project.techStack.slice(0, 3)

  return (
    <div className="bg-campus-card border border-campus-border rounded-xl p-4 card-hover flex flex-col gap-3">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-campus-surface flex items-center justify-center text-xl flex-shrink-0">
          {categoryIcon[project.category]}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-campus-text font-semibold text-sm">{project.title}</p>
          <p className="text-campus-muted text-xs mt-0.5 leading-relaxed">{project.tagline}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {visibleStack.map(tech => (
          <span key={tech} className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${techColors[tech] ?? 'bg-campus-surface text-campus-muted'}`}>
            {tech}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between mt-auto pt-2 border-t border-campus-border">
        <p className="text-campus-hint text-xs">By {project.madeBy} · {project.college}</p>
        <button
          onClick={() => onView(project.title)}
          className="text-campus-green text-xs font-medium hover:text-campus-green-dk transition-colors"
        >
          View project →
        </button>
      </div>
    </div>
  )
}
