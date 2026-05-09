import type { Listing, StudentProject, Community } from '../types/listing'

// TODO: Replace with Supabase:
// const { data: listings } = await supabase.from('listings').select('*').order('created_at', { ascending: false })
export const mockListings: Listing[] = [
  { id: 1,  title: 'Engineering Maths Vol.2',      description: 'R.K. Bansal — 3rd sem, good condition',        price: 150,   category: 'books',       condition: 'used', college: 'VNIT',  sellerName: 'Ananya S.',    emoji: '📚', imageUrl: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80', viewsToday: 18, createdAt: '2d ago' },
  { id: 2,  title: 'Physics for Engineers',         description: 'Halliday & Resnick, barely used',              price: 200,   category: 'books',       condition: 'new',  college: 'RCOEM', sellerName: 'Rahul M.',     emoji: '📗', imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80', viewsToday: 12, createdAt: '5h ago' },
  { id: 3,  title: 'Data Structures notes',         description: 'Handwritten, full sem coverage, clean',        price: 80,    category: 'books',       condition: 'used', college: 'YCCE',  sellerName: 'Priya K.',     emoji: '📓', imageUrl: 'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=900&q=80', viewsToday: 31, createdAt: '1d ago' },
  { id: 4,  title: 'C++ Programming — Balagurusamy',description: '2nd sem standard textbook',                   price: 120,   category: 'books',       condition: 'used', college: 'PCE',   sellerName: 'Dev R.',       emoji: '📘', imageUrl: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=900&q=80', viewsToday: 9,  createdAt: '3d ago' },
  { id: 5,  title: 'HP Laptop 15s',                 description: 'i5 10th gen, 8GB RAM, 512GB SSD',             price: 22000, category: 'electronics', condition: 'used', college: 'VNIT',  sellerName: 'Siddharth A.', emoji: '💻', imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80', viewsToday: 40, createdAt: '1d ago' },
  { id: 6,  title: 'Casio FX-991EX',               description: 'Scientific calculator, works perfectly',       price: 350,   category: 'electronics', condition: 'used', college: 'PCE',   sellerName: 'Nisha P.',     emoji: '🧮', imageUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=900&q=80', viewsToday: 22, createdAt: '6h ago' },
  { id: 7,  title: 'JBL Clip 3 Speaker',            description: 'Minor scratch on side, sounds great',         price: 900,   category: 'electronics', condition: 'used', college: 'RCOEM', sellerName: 'Arjun T.',     emoji: '🔊', imageUrl: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=900&q=80', viewsToday: 15, createdAt: '12h ago' },
  { id: 8,  title: 'Noise Colorfit Pro 3',          description: 'Smartwatch with box and charger included',    price: 1200,  category: 'electronics', condition: 'used', college: 'YCCE',  sellerName: 'Meera S.',     emoji: '⌚', imageUrl: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=900&q=80', viewsToday: 7,  createdAt: '4d ago' },
  { id: 9,  title: 'Hero Sprint 26T Cycle',         description: 'Minor dents on frame, rides very smooth',     price: 2200,  category: 'cycle',       condition: 'used', college: 'RCOEM', sellerName: 'Karan B.',     emoji: '🚲', imageUrl: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=900&q=80', viewsToday: 28, createdAt: '2d ago' },
  { id: 10, title: 'Swap: JEE Advanced Set',        description: 'Allen + Resonance modules, swap for GATE prep',price: 0,   category: 'books',       condition: 'swap', college: 'VNIT',  sellerName: 'Ritika G.',    emoji: '🔄', imageUrl: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80', viewsToday: 19, createdAt: '1d ago' },
  { id: 11, title: 'Ride to Pune — June 1',         description: 'Leaving Nagpur 7am, 3 seats available',       price: 400,   category: 'rideshare',   condition: 'ride', college: 'VNIT',  sellerName: 'Akash P.',     emoji: '🚗', imageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80', viewsToday: 34, createdAt: '8h ago',  daysUntilLeaving: 3 },
  { id: 12, title: 'Ride to Mumbai — May 12',       description: 'Sharing Ola cab, 2 seats left',               price: 600,   category: 'rideshare',   condition: 'ride', college: 'YCCE',  sellerName: 'Sneha R.',     emoji: '🚕', imageUrl: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=900&q=80', viewsToday: 38, createdAt: '3h ago',  daysUntilLeaving: 1 },
  { id: 13, title: 'Lost: Blue College ID Card',    description: 'Found near Library Block A — contact to return',price: 0,  category: 'lostfound',  condition: 'lost', college: 'YCCE',  sellerName: 'Anonymous',    emoji: '🪪', imageUrl: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80', viewsToday: 5,  createdAt: '5h ago' },
  { id: 14, title: 'Lost: Black Decathlon Bottle',  description: 'Found near Main Canteen, steel bottle',       price: 0,    category: 'lostfound',  condition: 'lost', college: 'PCE',   sellerName: 'Pooja N.',     emoji: '🍶', imageUrl: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=900&q=80', viewsToday: 3,  createdAt: '1d ago' },
]

// TODO: Replace with Supabase:
// const { data: projects } = await supabase.from('student_projects').select('*')
export const mockProjects: StudentProject[] = [
  { id: 1, title: 'AttendEase',   tagline: 'Smart attendance tracker with low-attendance alerts',         madeBy: 'Tejas P.',   college: 'VNIT Nagpur',  techStack: ['React', 'Node.js', 'Firebase'],       projectUrl: '#', category: 'web' },
  { id: 2, title: 'MessPing',     tagline: 'Daily mess menu notifier with student feedback voting',       madeBy: 'Pooja R.',   college: 'RCOEM',        techStack: ['Flutter', 'Supabase', 'FCM'],         projectUrl: '#', category: 'app' },
  { id: 3, title: 'BusBuddy',     tagline: 'Live college bus tracker with delay predictions',             madeBy: 'Arjun K.',   college: 'YCCE',         techStack: ['React Native', 'FastAPI', 'Mapbox'],  projectUrl: '#', category: 'app' },
  { id: 4, title: 'Alumni Loop',  tagline: 'Mentorship and internship connect for seniors and juniors',  madeBy: 'Sneha T.',   college: 'PCE Nagpur',   techStack: ['Next.js', 'PostgreSQL', 'Tailwind'],  projectUrl: '#', category: 'web' },
  { id: 5, title: 'HostelFix',    tagline: 'Hostel complaint portal with real-time status tracking',      madeBy: 'Rohit M.',   college: 'VNIT Nagpur',  techStack: ['Vue', 'Express', 'MongoDB'],           projectUrl: '#', category: 'web' },
  { id: 6, title: 'NotesNest',    tagline: 'Semester-wise notes sharing platform with quality scores',   madeBy: 'Kriti S.',   college: 'RCOEM',        techStack: ['React', 'TypeScript', 'Supabase'],    projectUrl: '#', category: 'ai'  },
]

// TODO: Replace with Supabase:
// const { data: communities } = await supabase.from('communities').select('*')
export const mockCommunities: Community[] = [
  { id: 1, name: 'GDG VNIT',               college: 'VNIT Nagpur', members: 420, category: 'Tech',           emoji: '🖥️' },
  { id: 2, name: 'Coding Club RCOEM',      college: 'RCOEM',       members: 365, category: 'Tech',           emoji: '💻' },
  { id: 3, name: 'Music Society YCCE',     college: 'YCCE',        members: 189, category: 'Arts',           emoji: '🎵' },
  { id: 4, name: 'Entrepreneurship Cell',  college: 'PCE Nagpur',  members: 240, category: 'Business',       emoji: '🚀' },
  { id: 5, name: 'Design Club VNIT',       college: 'VNIT Nagpur', members: 156, category: 'Design',         emoji: '🎨' },
  { id: 6, name: 'Literary Club RCOEM',    college: 'RCOEM',       members: 98,  category: 'Literature',     emoji: '📖' },
]

export const trendingTags: string[] = ['Cycles', 'Python books', 'Pune ride', 'Calculators', 'Lost IDs', 'Laptops']
