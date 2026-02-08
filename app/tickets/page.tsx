// [MOCK] - This file uses simulated data and local state.

'use client'

import { motion } from 'framer-motion'
import { useMockAuth } from '@/hooks/use-mock-auth'
import { useMockData } from '@/hooks/use-mock-data'
import { getMockBookings, getMockEvents } from '@/lib/mock-data'
import { TicketCard } from '@/components/shared/ticket-card'
import { Ticket, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

// 🔄 SUPABASE_INTEGRATION_POINT: Replace with real Supabase query
// Future: const { data: tickets } = await supabase
//   .from('bookings')
//   .select('*, events(*)')
//   .eq('user_id', userId)
//   .eq('status', 'approved')

export default function TicketsPage() {
  const { user, isGuest } = useMockAuth()
  const { data: bookings, loading: bookingsLoading } = useMockData(
    () => getMockBookings(user?.id || ''),
    `bookings-${user?.id}`,
    { skip: isGuest }
  )
  const { data: events, loading: eventsLoading } = useMockData(getMockEvents, 'events')

  const loading = bookingsLoading || eventsLoading

  if (isGuest) {
    return (
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-2xl p-12"
          >
            <AlertCircle className="w-16 h-16 text-accent-pink mx-auto mb-6" />
            <h1 className="text-3xl font-bold mb-4">Login Required</h1>
            <p className="text-white/70 mb-6">
              Please log in to view your tickets. Switch to User or Admin role in the header.
            </p>
          </motion.div>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="glass rounded-2xl p-6 animate-pulse">
              <div className="h-80 bg-white/10 rounded-xl mb-4"></div>
              <div className="h-4 bg-white/10 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const approvedBookings = bookings?.filter(b => b.status === 'approved') || []

  // Get event details for each booking
  const bookingsWithEvents = approvedBookings.map(booking => {
    const event = events?.find(e => e.id === booking.event_id)
    return { booking, event }
  }).filter(item => item.event !== undefined)

  if (bookingsWithEvents.length === 0) {
    return (
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="glass rounded-2xl p-12">
            <Ticket className="w-16 h-16 text-accent-pink mx-auto mb-6" />
            <h1 className="text-3xl font-bold mb-4">No Tickets Yet</h1>
            <p className="text-white/70 mb-6">
              You don't have any approved tickets yet. Book your first event to get started!
            </p>
            <Link href="/events">
              <Button className="bg-gradient-to-r from-accent-pink to-accent-pink-light hover:opacity-90">
                Browse Events
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-accent-pink to-accent-indigo bg-clip-text text-transparent">
            My Tickets
          </h1>
          <span className="glass px-4 py-2 rounded-full text-sm font-semibold">
            {bookingsWithEvents.length} {bookingsWithEvents.length === 1 ? 'Ticket' : 'Tickets'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {bookingsWithEvents.map((item, index) => (
            <motion.div
              key={item.booking.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <TicketCard booking={item.booking} event={item.event!} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
