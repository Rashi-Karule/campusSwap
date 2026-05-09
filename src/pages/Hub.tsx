import { useState, useMemo, useCallback, useEffect } from 'react'
import type { Listing, StudentProject, Community, Toast } from '../types/listing'
import { mockListings, mockProjects, mockCommunities, trendingTags } from '../data/mockData'
import SearchBar from '../components/SearchBar'
import FilterBar from '../components/FilterBar'
import StatsBar from '../components/StatsBar'
import AmbassadorBanner from '../components/AmbassadorBanner'
import TrendingTags from '../components/TrendingTags'
import ListingCard from '../components/ListingCard'
import ProjectCard from '../components/ProjectCard'
import CommunityStrip from '../components/CommunityStrip'
import { supabase, hasSupabaseConfig } from '../lib/supabase'

type Category = 'all' | 'books' | 'electronics' | 'cycle' | 'rideshare' | 'lostfound'
type SortKey  = 'newest' | 'price_asc' | 'price_desc' | 'free_first'
type ThemeMode = 'light' | 'dark'

let toastCounter = 0

function formatCreatedAt(value: string) {
  const timestamp = new Date(value).getTime()
  if (Number.isNaN(timestamp)) return value

  const diffMs = Date.now() - timestamp
  if (diffMs < 60_000) return 'Just now'
  if (diffMs < 3_600_000) return `${Math.floor(diffMs / 60_000)}m ago`
  if (diffMs < 86_400_000) return `${Math.floor(diffMs / 3_600_000)}h ago`
  return `${Math.floor(diffMs / 86_400_000)}d ago`
}

export default function Hub() {
  const [listings, setListings] = useState<Listing[]>(mockListings)
  const [projects, setProjects] = useState<StudentProject[]>(mockProjects)
  const [communities, setCommunities] = useState<Community[]>(mockCommunities)
  const [search, setSearch]     = useState('')
  const [category, setCategory] = useState<Category>('all')
  const [sort, setSort]         = useState<SortKey>('newest')
  const [toasts, setToasts]     = useState<Toast[]>([])
  const [theme, setTheme]       = useState<ThemeMode>(() => {
    const savedTheme = window.localStorage.getItem('campusswap-theme')
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  const showToast = useCallback((message: string) => {
    const id = ++toastCounter
    setToasts(t => [...t, { id, message }])
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3000)
  }, [])

  useEffect(() => {
    if (!supabase || !hasSupabaseConfig) {
      return
    }
    const client = supabase

    let cancelled = false

    const loadFromSupabase = async () => {
      const [listingsRes, projectsRes, communitiesRes] = await Promise.all([
        client.from('listings').select('*').order('created_at', { ascending: false }),
        client.from('student_projects').select('*').order('id', { ascending: true }),
        client.from('communities').select('*').order('id', { ascending: true }),
      ])

      if (cancelled) return

      if (!listingsRes.error && listingsRes.data && listingsRes.data.length > 0) {
        const mappedListings = listingsRes.data.map((item): Listing => ({
          id: item.id,
          title: item.title,
          description: item.description,
          price: item.price,
          category: item.category,
          condition: item.condition,
          college: item.college,
          sellerName: item.seller_name,
          emoji: item.emoji ?? '📦',
          imageUrl: item.image_url ?? undefined,
          viewsToday: item.views_today ?? 0,
          createdAt: formatCreatedAt(item.created_at ?? ''),
          daysUntilLeaving: item.days_until_leaving ?? undefined,
        }))
        setListings(mappedListings)
      }

      if (!projectsRes.error && projectsRes.data && projectsRes.data.length > 0) {
        const mappedProjects = projectsRes.data.map((item): StudentProject => ({
          id: item.id,
          title: item.title,
          tagline: item.tagline,
          madeBy: item.made_by,
          college: item.college,
          techStack: item.tech_stack ?? [],
          projectUrl: item.project_url ?? '#',
          category: item.category,
        }))
        setProjects(mappedProjects)
      }

      if (!communitiesRes.error && communitiesRes.data && communitiesRes.data.length > 0) {
        const mappedCommunities = communitiesRes.data.map((item): Community => ({
          id: item.id,
          name: item.name,
          college: item.college,
          members: item.members,
          category: item.category,
          emoji: item.emoji ?? '🎓',
        }))
        setCommunities(mappedCommunities)
      }
    }

    loadFromSupabase().catch(() => {
      if (!cancelled) {
        showToast('Supabase not reachable, using local demo data.')
      }
    })

    return () => {
      cancelled = true
    }
  }, [showToast])

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim()
    let data = listings.filter(l => {
      const matchCat = category === 'all' || l.category === category
      const matchSearch = !q
        || l.title.toLowerCase().includes(q)
        || l.description.toLowerCase().includes(q)
        || l.sellerName.toLowerCase().includes(q)
        || l.college.toLowerCase().includes(q)
      return matchCat && matchSearch
    })
    if (sort === 'price_asc')   data = [...data].sort((a, b) => a.price - b.price)
    if (sort === 'price_desc')  data = [...data].sort((a, b) => b.price - a.price)
    if (sort === 'free_first')  data = [...data].sort((a, b) => a.price - b.price)
    return data
  }, [listings, search, category, sort])

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: listings.length }
    for (const l of listings) {
      counts[l.category] = (counts[l.category] ?? 0) + 1
    }
    return counts
  }, [listings])

  // Keyboard shortcut: / to focus search
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === '/' && !(e.target instanceof HTMLInputElement)) {
        e.preventDefault()
        document.querySelector<HTMLInputElement>('input[type=text]')?.focus()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem('campusswap-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(t => (t === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="min-h-screen bg-campus-base">

      {/* ── Topbar ── */}
      <header className="bg-campus-card border-b border-campus-border sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="w-2.5 h-2.5 rounded-full bg-campus-green" />
            <span className="text-campus-text font-semibold text-base tracking-tight">CampusSwap</span>
            <span className="text-[10px] bg-campus-green-lt text-campus-green-dk px-2 py-0.5 rounded-full font-medium">verified only</span>
          </div>

          {/* Search */}
          <SearchBar value={search} onChange={setSearch} />

          {/* Right actions */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="h-9 px-3 rounded-full border border-campus-border bg-campus-surface text-campus-text hover:border-campus-hint transition-colors text-xs font-medium"
            >
              {theme === 'dark' ? 'Light mode' : 'Dark mode'}
            </button>
            <button
              onClick={() => showToast('Notifications coming soon!')}
              aria-label="Notifications"
              className="w-9 h-9 rounded-full flex items-center justify-center text-campus-hint hover:text-campus-text hover:bg-campus-surface transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </button>
            <button
              onClick={() => showToast('Sign in coming soon! 🚀')}
              className="bg-campus-green hover:bg-campus-green-mid text-white text-xs font-medium px-4 py-2 rounded-full transition-colors"
            >
              Sign in
            </button>
          </div>
        </div>
      </header>

      {/* ── Page content ── */}
      <main className="max-w-6xl mx-auto px-4 py-6 flex flex-col gap-6">

        {/* Stats */}
        <StatsBar activeListings={filtered.length} />

        {/* Ambassador Banner */}
        <AmbassadorBanner onApply={() => showToast('Redirecting to ambassador application... 🎓')} />

        {/* Trending tags */}
        <TrendingTags tags={trendingTags} onTagClick={tag => setSearch(tag)} />

        {/* Filter + Toolbar */}
        <div className="flex flex-col gap-3">
          <FilterBar active={category} onChange={setCategory} counts={categoryCounts} />
          <div className="flex items-center justify-between">
            <p className="text-campus-hint text-sm">
              Showing <span className="text-campus-text font-medium">{filtered.length}</span> listing{filtered.length !== 1 ? 's' : ''}
              {search && <span> for "<span className="text-campus-green">{search}</span>"</span>}
            </p>
            <select
              value={sort}
              onChange={e => setSort(e.target.value as SortKey)}
              className="text-xs border border-campus-border rounded-lg px-3 py-1.5 bg-campus-card text-campus-muted outline-none focus:border-campus-green cursor-pointer"
            >
              <option value="newest">Newest first</option>
              <option value="price_asc">Price: low to high</option>
              <option value="price_desc">Price: high to low</option>
              <option value="free_first">Free / swap first</option>
            </select>
          </div>
        </div>

        {/* Listings grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {filtered.map(listing => (
              <ListingCard
                key={listing.id}
                listing={listing}
                onContact={name => showToast(`Message sent to ${name}! They'll reply on WhatsApp. 📲`)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-campus-card border border-campus-border rounded-xl flex flex-col items-center justify-center py-16 gap-3">
            <span className="text-4xl">📭</span>
            <p className="text-campus-text font-medium">No listings found</p>
            <p className="text-campus-hint text-sm">Try a different search or category</p>
            <button
              onClick={() => { setSearch(''); setCategory('all') }}
              className="mt-2 text-campus-green text-sm font-medium hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* ── Student Projects ── */}
        <div className="mt-4">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-1 h-10 rounded-full bg-campus-green flex-shrink-0" />
            <div>
              <h2 className="text-campus-text text-xl font-semibold">Student Projects on CampusSwap</h2>
              <p className="text-campus-muted text-sm mt-0.5">Made by students, for students.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                onView={title => showToast(`Opening ${title}... 🚀`)}
              />
            ))}
          </div>
        </div>

        {/* ── Communities ── */}
        <div className="mt-4">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-1 h-10 rounded-full bg-campus-green flex-shrink-0" />
            <div>
              <h2 className="text-campus-text text-xl font-semibold">Campus Communities</h2>
              <p className="text-campus-muted text-sm mt-0.5">Find your people. Join a community at your college.</p>
            </div>
          </div>
          <CommunityStrip
            communities={communities}
            onJoin={name => showToast(`You've joined ${name}! 🎉`)}
          />
        </div>

      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-campus-border mt-10 py-5">
        <p className="text-center text-campus-hint text-xs">
          CampusSwap © 2026 · Made for students, by students ·{' '}
          <button onClick={() => showToast('Privacy policy coming soon')} className="hover:text-campus-muted transition-colors">Privacy</button>
          {' · '}
          <button onClick={() => showToast('Terms coming soon')} className="hover:text-campus-muted transition-colors">Terms</button>
          {' · '}
          <button onClick={() => showToast('Contact: karulerashi@gmail.com')} className="hover:text-campus-muted transition-colors">Contact</button>
        </p>
      </footer>

      {/* ── Toast stack ── */}
      <div className="fixed bottom-5 right-5 flex flex-col gap-2 z-50 pointer-events-none">
        {toasts.map(t => (
          <div
            key={t.id}
            className="bg-campus-card border border-campus-border text-campus-text text-sm px-4 py-3 rounded-xl shadow-lg max-w-xs pointer-events-auto animate-fade-in"
          >
            {t.message}
          </div>
        ))}
      </div>

    </div>
  )
}
