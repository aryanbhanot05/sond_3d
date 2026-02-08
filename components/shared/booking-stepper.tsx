// [MOCK] - This file uses simulated data and local state.

'use client'

import { useMockAuth } from '@/hooks/use-mock-auth'
import { useMockData } from '@/hooks/use-mock-data'
import { getMockBookings } from '@/lib/mock-data'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { CheckCircle2, Clock, Upload, Ticket, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

// 🔄 SUPABASE_INTEGRATION_POINT: Replace with real-time subscription
// Future: Subscribe to bookings table for live status updates
// supabase.channel('bookings').on('postgres_changes', {...}).subscribe()

export function BookingStepper() {
  const { user, isGuest } = useMockAuth()
  const { data: bookings, loading } = useMockData(
    () => getMockBookings(user?.id || ''),
    `bookings-${user?.id}`,
    { skip: isGuest }
  )

  if (isGuest) {
    return (
      <div className="glass rounded-2xl p-8 text-center">
        <AlertCircle className="w-12 h-12 text-accent-pink mx-auto mb-4" />
        <h3 className="text-xl font-semibold mb-2">Sign in to book events</h3>
        <p className="text-white/60 mb-4">Switch to User or Admin role to start booking events</p>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="glass rounded-2xl p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-white/10 rounded w-3/4"></div>
          <div className="h-4 bg-white/10 rounded w-1/2"></div>
        </div>
      </div>
    )
  }

  const latestBooking = bookings && bookings.length > 0 ? bookings[0] : null

  if (!latestBooking) {
    return (
      <div className="glass rounded-2xl p-8 text-center">
        <Ticket className="w-12 h-12 text-accent-pink mx-auto mb-4" />
        <h3 className="text-xl font-semibold mb-2">No bookings yet</h3>
        <p className="text-white/60 mb-4">Start by booking your first event</p>
        <Link href="/events">
          <Button className="bg-gradient-to-r from-accent-pink to-accent-pink-light hover:opacity-90">
            Browse Events
          </Button>
        </Link>
      </div>
    )
  }

  const steps = [
    {
      id: 'selection',
      label: 'Selection',
      description: 'Browse events',
      icon: Ticket,
      completed: true,
    },
    {
      id: 'payment_uploaded',
      label: 'Payment Uploaded',
      description: 'Payment proof submitted',
      icon: Upload,
      completed: latestBooking.status !== 'pending',
    },
    {
      id: 'pending',
      label: 'Pending',
      description: 'Awaiting admin approval',
      icon: Clock,
      completed: latestBooking.status === 'approved' || latestBooking.status === 'rejected',
    },
    {
      id: 'issued',
      label: 'Issued',
      description: 'Ticket issued',
      icon: CheckCircle2,
      completed: latestBooking.status === 'approved',
    },
  ]

  const currentStepIndex = steps.findIndex(step => !step.completed)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass rounded-2xl p-8"
    >
      <h2 className="text-2xl font-bold mb-6">Booking Status</h2>

      {latestBooking.status === 'rejected' && (
        <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-red-400">Booking Rejected</p>
              <p className="text-white/70 text-sm mt-1">
                {latestBooking.admin_notes || 'Your booking was rejected. Please contact support for details.'}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="relative">
        {/* Progress Line */}
        <div className="absolute top-6 left-0 right-0 h-0.5 bg-white/10">
          <motion.div
            className="h-full bg-gradient-to-r from-accent-pink to-accent-pink-light"
            initial={{ width: '0%' }}
            animate={{
              width: `${((currentStepIndex === -1 ? steps.length : currentStepIndex) / (steps.length - 1)) * 100}%`,
            }}
            transition={{ duration: 0.8, delay: 0.2 }}
          />
        </div>

        {/* Steps */}
        <div className="relative flex justify-between">
          {steps.map((step, index) => {
            const Icon = step.icon
            const isActive = index === currentStepIndex
            const isCompleted = step.completed

            return (
              <div key={step.id} className="flex flex-col items-center" style={{ flex: 1 }}>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                    isCompleted
                      ? 'bg-gradient-to-r from-accent-pink to-accent-pink-light'
                      : isActive
                      ? 'bg-white/20 border-2 border-accent-pink'
                      : 'bg-white/10'
                  }`}
                >
                  <Icon className={`w-6 h-6 ${isCompleted || isActive ? 'text-white' : 'text-white/50'}`} />
                </motion.div>
                <p className={`text-sm font-semibold ${isCompleted || isActive ? 'text-white' : 'text-white/50'}`}>
                  {step.label}
                </p>
                <p className={`text-xs ${isCompleted || isActive ? 'text-white/70' : 'text-white/40'}`}>
                  {step.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>

      {latestBooking.status === 'approved' && (
        <div className="mt-6 text-center">
          <Link href="/tickets">
            <Button className="bg-gradient-to-r from-accent-pink to-accent-pink-light hover:opacity-90">
              View My Tickets
            </Button>
          </Link>
        </div>
      )}

      {latestBooking.status === 'payment_uploaded' && (
        <div className="mt-6 text-center">
          <p className="text-white/70 text-sm">
            Your payment proof is being reviewed. You'll be notified once approved.
          </p>
        </div>
      )}
    </motion.div>
  )
}
