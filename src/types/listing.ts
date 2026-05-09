export interface Listing {
  id: number
  title: string
  description: string
  price: number
  category: 'books' | 'electronics' | 'cycle' | 'rideshare' | 'lostfound' | 'other'
  condition: 'new' | 'used' | 'swap' | 'lost' | 'ride'
  college: string
  sellerName: string
  emoji: string
  imageUrl?: string
  viewsToday: number
  createdAt: string
  daysUntilLeaving?: number
}

export interface StudentProject {
  id: number
  title: string
  tagline: string
  madeBy: string
  college: string
  techStack: string[]
  projectUrl: string
  category: 'web' | 'app' | 'ai' | 'hardware' | 'other'
}

export interface Community {
  id: number
  name: string
  college: string
  members: number
  category: string
  emoji: string
}

export interface Toast {
  id: number
  message: string
}
