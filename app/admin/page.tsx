// [MOCK] - This file uses simulated data and local state.

'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { useMockAuth } from '@/hooks/use-mock-auth'
import { useMockData } from '@/hooks/use-mock-data'
import { getMockPendingBookings, getMockEvents } from '@/lib/mock-data'
import { ApprovalQueue } from '@/components/shared/approval-queue'
import { ShieldCheck, AlertTriangle } from 'lucide-react'
import { toast } from 'sonner'

// 🔄 SUPABASE_INTEGRATION_POINT: Query pending bookings
// Future: const { data: pendingBookings } = await supabase
//   .from('bookings')
//   .select('*, events(*), users(*)')
//   .eq('status', 'payment_uploaded')

export default function AdminPage() {
  const router = useRouter()
  const { role, isAdmin, isLoading } = useMockAuth()
  const { data: pendingBookings, loading: bookingsLoading, refetch } = useMockData(
    getMockPendingBookings,
    'pending-bookings',
    { skip: !isAdmin }
  )
  const { data: events, loading: eventsLoading } = useMockData(
    getMockEvents,
    'events',
    { skip: !isAdmin }
  )

  // Redirect non-admin users
  useEffect(() => {
    if (!isLoading && !isAdmin) {
      toast.error("You don't have permission to access this page")
      router.push('/')
    }
  }, [isAdmin, isLoading, router])

  const handleApprove = (bookingId: string) => {
    // In a real app, this would update the database
    // For now, just refetch to simulate the update
    setTimeout(() => {
      refetch()
    }, 1000)
  }

  const handleReject = (bookingId: string, reason: string) => {
    // In a real app, this would update the database with rejection reason
    // For now, just refetch to simulate the update
    setTimeout(() => {
      refetch()
    }, 1000)
  }

  // Show loading while checking auth
  if (isLoading || !isAdmin) {
    return (
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="glass rounded-2xl p-12 animate-pulse">
            <div className="h-16 w-16 bg-white/10 rounded-full mx-auto mb-4"></div>
            <div className="h-4 bg-white/10 rounded w-1/2 mx-auto"></div>
          </div>
        </div>
      </div>
    )
  }

  const loading = bookingsLoading || eventsLoading

  // Get bookings with event details
  const bookingsWithEvents = pendingBookings?.map(booking => {
    const event = events?.find(e => e.id === booking.event_id)
    return { booking, event }
  }).filter(item => item.event !== undefined) as Array<{ booking: any; event: any }> || []

  return (
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-gradient-to-r from-accent-pink to-accent-indigo">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-accent-pink to-accent-indigo bg-clip-text text-transparent">
                Admin Portal
              </h1>
              <p className="text-white/70">Review and approve event bookings</p>
            </div>
          </div>
          {!loading && (
            <span className="glass px-4 py-2 rounded-full text-sm font-semibold">
              {bookingsWithEvents.length} Pending {bookingsWithEvents.length === 1 ? 'Booking' : 'Bookings'}
            </span>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass rounded-2xl p-6 animate-pulse">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="aspect-video bg-white/10 rounded-xl"></div>
                  <div className="lg:col-span-2 space-y-3">
                    <div className="h-4 bg-white/10 rounded w-3/4"></div>
                    <div className="h-4 bg-white/10 rounded w-1/2"></div>
                    <div className="h-4 bg-white/10 rounded w-2/3"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Approval Queue */}
        {!loading && (
          <ApprovalQueue
            bookings={bookingsWithEvents}
            onApprove={handleApprove}
            onReject={handleReject}
          />
        )}
      </motion.div>
    </div>
  )
}
