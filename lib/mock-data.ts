// [MOCK] - This file uses simulated data and local state.

// 🔄 SUPABASE_INTEGRATION_POINT: This file defines mock data structures
// that will be replaced with real Supabase tables and queries.

// ===== TYPE DEFINITIONS =====

// Supabase Table: events
// Columns:
//   - id: uuid (primary key)
//   - title: text (not null)
//   - description: text
//   - date: timestamptz (not null)
//   - venue: text (not null)
//   - status: enum('available', 'upcoming', 'past')
//   - capacity: integer (not null)
//   - available: integer (not null)
//   - price: numeric(10, 2) (not null)
//   - ticket_bg_url: text
//   - created_at: timestamptz (default: now())
export type Event = {
  id: string
  title: string
  description: string
  date: string // ISO 8601
  venue: string
  status: 'available' | 'upcoming' | 'past'
  capacity: number
  available: number
  price: number
  ticket_bg_url: string
  created_at: string // ISO 8601
}

// Supabase Table: bookings
// Columns:
//   - id: uuid (primary key)
//   - user_id: uuid (foreign key to users)
//   - event_id: uuid (foreign key to events)
//   - status: enum('pending', 'payment_uploaded', 'approved', 'rejected')
//   - ticket_code: text (unique)
//   - screenshot_url: text
//   - created_at: timestamptz (default: now())
//   - approved_at: timestamptz (nullable)
//   - admin_notes: text (nullable)
export type Booking = {
  id: string
  user_id: string
  event_id: string
  status: 'pending' | 'payment_uploaded' | 'approved' | 'rejected'
  ticket_code: string
  screenshot_url: string
  created_at: string // ISO 8601
  approved_at: string | null
  admin_notes: string | null
}

// Supabase Auth: auth.users + custom profile table
// Profile columns: id (uuid, foreign key to auth.users), role (enum)
export type User = {
  id: string
  email: string
  name: string
  role: 'guest' | 'user' | 'admin'
}

// ===== HELPER FUNCTIONS =====

export const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// Generate unique 8-character ticket code (format: XX-NN-XXN)
export function generateTicketCode(): string {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const numbers = '0123456789'

  const randomLetter = () => letters[Math.floor(Math.random() * letters.length)]
  const randomNumber = () => numbers[Math.floor(Math.random() * numbers.length)]

  return `${randomLetter()}${randomLetter()}-${randomNumber()}${randomNumber()}-${randomLetter()}${randomLetter()}${randomNumber()}`
}

// ===== MOCK DATA GENERATORS =====

// Generate 12 mock events (4 available, 4 upcoming, 4 past)
export function generateMockEvents(): Event[] {
  const now = new Date()
  const futureDate = (days: number) => {
    const date = new Date(now)
    date.setDate(date.getDate() + days)
    return date.toISOString()
  }
  const pastDate = (days: number) => {
    const date = new Date(now)
    date.setDate(date.getDate() - days)
    return date.toISOString()
  }

  return [
    // Available events (future, has capacity)
    {
      id: '1',
      title: 'Neon Nights Festival',
      description: 'Experience the ultimate electronic music festival with world-class DJs and stunning visuals.',
      date: futureDate(30),
      venue: 'Downtown Arena',
      status: 'available',
      capacity: 500,
      available: 250,
      price: 99.99,
      ticket_bg_url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop',
      created_at: now.toISOString(),
    },
    {
      id: '2',
      title: 'Jazz Under the Stars',
      description: 'Intimate jazz performance featuring Grammy-nominated artists in an outdoor amphitheater.',
      date: futureDate(45),
      venue: 'Riverside Amphitheater',
      status: 'available',
      capacity: 300,
      available: 150,
      price: 75.00,
      ticket_bg_url: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=800&h=600&fit=crop',
      created_at: now.toISOString(),
    },
    {
      id: '3',
      title: 'Tech Summit 2026',
      description: 'Join industry leaders for keynotes, workshops, and networking at the premier tech conference.',
      date: futureDate(60),
      venue: 'Convention Center',
      status: 'available',
      capacity: 1000,
      available: 500,
      price: 299.00,
      ticket_bg_url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop',
      created_at: now.toISOString(),
    },
    {
      id: '4',
      title: 'Indie Rock Showcase',
      description: 'Discover emerging indie rock bands in an intimate venue setting.',
      date: futureDate(20),
      venue: 'The Underground',
      status: 'available',
      capacity: 200,
      available: 75,
      price: 35.00,
      ticket_bg_url: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&h=600&fit=crop',
      created_at: now.toISOString(),
    },
    // Upcoming events (sold out or user has booked)
    {
      id: '5',
      title: 'Classical Gala Night',
      description: 'Symphony orchestra performs timeless classics in a grand concert hall.',
      date: futureDate(15),
      venue: 'Grand Opera House',
      status: 'upcoming',
      capacity: 800,
      available: 0,
      price: 120.00,
      ticket_bg_url: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=800&h=600&fit=crop',
      created_at: now.toISOString(),
    },
    {
      id: '6',
      title: 'Food & Wine Expo',
      description: 'Taste delicacies from top chefs and sommeliers at this exclusive culinary event.',
      date: futureDate(25),
      venue: 'Waterfront Pavilion',
      status: 'upcoming',
      capacity: 400,
      available: 0,
      price: 85.00,
      ticket_bg_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop',
      created_at: now.toISOString(),
    },
    {
      id: '7',
      title: 'Stand-Up Comedy Night',
      description: 'Laugh until it hurts with hilarious performances from top comedians.',
      date: futureDate(10),
      venue: 'Comedy Club Downtown',
      status: 'upcoming',
      capacity: 250,
      available: 0,
      price: 45.00,
      ticket_bg_url: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=800&h=600&fit=crop',
      created_at: now.toISOString(),
    },
    {
      id: '8',
      title: 'Art Gallery Opening',
      description: 'Exclusive preview of contemporary art from emerging and established artists.',
      date: futureDate(5),
      venue: 'Modern Art Museum',
      status: 'upcoming',
      capacity: 150,
      available: 0,
      price: 50.00,
      ticket_bg_url: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&h=600&fit=crop',
      created_at: now.toISOString(),
    },
    // Past events
    {
      id: '9',
      title: 'Summer Music Festival',
      description: 'Three-day outdoor music festival featuring 50+ artists across multiple stages.',
      date: pastDate(10),
      venue: 'Lakeside Park',
      status: 'past',
      capacity: 5000,
      available: 0,
      price: 199.99,
      ticket_bg_url: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&h=600&fit=crop',
      created_at: pastDate(90),
    },
    {
      id: '10',
      title: 'Blockchain Conference',
      description: 'Explore the future of Web3, cryptocurrency, and decentralized technologies.',
      date: pastDate(30),
      venue: 'Tech Hub',
      status: 'past',
      capacity: 600,
      available: 0,
      price: 250.00,
      ticket_bg_url: 'https://images.unsplash.com/photo-1559523161-0fc0d8b38a7a?w=800&h=600&fit=crop',
      created_at: pastDate(120),
    },
    {
      id: '11',
      title: 'Rock Legends Reunion',
      description: 'Iconic rock band reunites for one unforgettable night of classic hits.',
      date: pastDate(60),
      venue: 'Stadium Arena',
      status: 'past',
      capacity: 10000,
      available: 0,
      price: 150.00,
      ticket_bg_url: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=800&h=600&fit=crop',
      created_at: pastDate(150),
    },
    {
      id: '12',
      title: 'Broadway Musical',
      description: 'Award-winning musical returns with stunning choreography and powerful vocals.',
      date: pastDate(90),
      venue: 'Theater District',
      status: 'past',
      capacity: 1200,
      available: 0,
      price: 95.00,
      ticket_bg_url: 'https://images.unsplash.com/photo-1503095396549-807759245b35?w=800&h=600&fit=crop',
      created_at: pastDate(180),
    },
  ]
}

// Generate 8 mock bookings with various statuses
export function generateMockBookings(userId: string): Booking[] {
  const now = new Date()
  const pastDate = (days: number) => {
    const date = new Date(now)
    date.setDate(date.getDate() - days)
    return date.toISOString()
  }

  return [
    {
      id: 'booking-1',
      user_id: userId,
      event_id: '1',
      status: 'approved',
      ticket_code: generateTicketCode(),
      screenshot_url: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200"><rect fill="%23333" width="300" height="200"/><text x="50%" y="50%" fill="white" font-size="16" text-anchor="middle">Payment Screenshot</text></svg>',
      created_at: pastDate(5),
      approved_at: pastDate(3),
      admin_notes: null,
    },
    {
      id: 'booking-2',
      user_id: userId,
      event_id: '2',
      status: 'payment_uploaded',
      ticket_code: generateTicketCode(),
      screenshot_url: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200"><rect fill="%23444" width="300" height="200"/><text x="50%" y="50%" fill="white" font-size="16" text-anchor="middle">Payment Proof</text></svg>',
      created_at: pastDate(2),
      approved_at: null,
      admin_notes: null,
    },
    {
      id: 'booking-3',
      user_id: userId,
      event_id: '3',
      status: 'approved',
      ticket_code: generateTicketCode(),
      screenshot_url: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200"><rect fill="%23555" width="300" height="200"/><text x="50%" y="50%" fill="white" font-size="16" text-anchor="middle">Payment Confirmed</text></svg>',
      created_at: pastDate(10),
      approved_at: pastDate(8),
      admin_notes: null,
    },
    {
      id: 'booking-4',
      user_id: 'user-002',
      event_id: '4',
      status: 'payment_uploaded',
      ticket_code: generateTicketCode(),
      screenshot_url: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200"><rect fill="%23666" width="300" height="200"/><text x="50%" y="50%" fill="white" font-size="16" text-anchor="middle">Transaction Receipt</text></svg>',
      created_at: pastDate(1),
      approved_at: null,
      admin_notes: null,
    },
    {
      id: 'booking-5',
      user_id: 'user-003',
      event_id: '1',
      status: 'payment_uploaded',
      ticket_code: generateTicketCode(),
      screenshot_url: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200"><rect fill="%23777" width="300" height="200"/><text x="50%" y="50%" fill="white" font-size="16" text-anchor="middle">Bank Transfer</text></svg>',
      created_at: pastDate(1),
      approved_at: null,
      admin_notes: null,
    },
  ]
}

// Mock users
export const MOCK_USERS: Record<string, User> = {
  guest: {
    id: 'guest-000',
    email: '',
    name: 'Guest',
    role: 'guest',
  },
  user: {
    id: 'user-001',
    email: 'demo@user.com',
    name: 'Demo User',
    role: 'user',
  },
  admin: {
    id: 'admin-001',
    email: 'admin@arydew.com',
    name: 'Admin',
    role: 'admin',
  },
}

// ===== DATA FETCHING FUNCTIONS =====

// Get all events
export async function getMockEvents(): Promise<Event[]> {
  await sleep(800) // Simulate network delay
  return generateMockEvents()
}

// Get events by status
export async function getMockEventsByStatus(status: Event['status']): Promise<Event[]> {
  await sleep(800)
  const events = generateMockEvents()
  return events.filter(event => event.status === status)
}

// Get single event
export async function getMockEvent(id: string): Promise<Event | null> {
  await sleep(800)
  const events = generateMockEvents()
  return events.find(event => event.id === id) || null
}

// Get bookings for a user
export async function getMockBookings(userId: string): Promise<Booking[]> {
  await sleep(800)
  const allBookings = generateMockBookings(userId)
  return allBookings.filter(booking => booking.user_id === userId)
}

// Get all bookings with payment_uploaded status (for admin)
export async function getMockPendingBookings(): Promise<Booking[]> {
  await sleep(800)
  const allBookings = generateMockBookings('user-001')
  return allBookings.filter(booking => booking.status === 'payment_uploaded')
}

// Get booking with event details
export async function getMockBookingWithEvent(bookingId: string): Promise<(Booking & { event: Event }) | null> {
  await sleep(800)
  const allBookings = generateMockBookings('user-001')
  const booking = allBookings.find(b => b.id === bookingId)
  if (!booking) return null

  const event = await getMockEvent(booking.event_id)
  if (!event) return null

  return { ...booking, event }
}
