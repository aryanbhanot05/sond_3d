// [MOCK] - This file uses simulated data and local state.

'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, X as XIcon, ZoomIn, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import { useAudio } from '@/hooks/use-audio'
import type { Booking, Event } from '@/lib/mock-data'
import { toast } from 'sonner'
import Image from 'next/image'

// 🔄 SUPABASE_INTEGRATION_POINT: Call Edge Function for email
// Future: await supabase.functions.invoke('send-approval-email', {...})

type ApprovalQueueProps = {
  bookings: Array<{ booking: Booking; event: Event }>
  onApprove: (bookingId: string) => void
  onReject: (bookingId: string, reason: string) => void
}

export function ApprovalQueue({ bookings, onApprove, onReject }: ApprovalQueueProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [rejectingId, setRejectingId] = useState<string | null>(null)
  const [rejectReason, setRejectReason] = useState('')
  const [processingId, setProcessingId] = useState<string | null>(null)
  const { playClick, playSuccess } = useAudio()

  const handleApprove = async (bookingId: string, ticketCode: string) => {
    playClick()
    setProcessingId(bookingId)

    // Simulate API call (800ms delay)
    await new Promise(resolve => setTimeout(resolve, 800))

    onApprove(bookingId)
    toast.success(`Booking ${ticketCode} approved`)
    playSuccess()
    setProcessingId(null)
  }

  const handleReject = async (bookingId: string, ticketCode: string) => {
    playClick()
    setProcessingId(bookingId)

    // Simulate API call (800ms delay)
    await new Promise(resolve => setTimeout(resolve, 800))

    onReject(bookingId, rejectReason)
    toast.success(`Booking ${ticketCode} rejected`)
    setProcessingId(null)
    setRejectingId(null)
    setRejectReason('')
  }

  if (bookings.length === 0) {
    return (
      <div className="glass rounded-2xl p-12 text-center">
        <CheckCircle2 className="w-16 h-16 text-green-400 mx-auto mb-6" />
        <h3 className="text-2xl font-bold mb-2">All Caught Up!</h3>
        <p className="text-white/70">No pending approvals at the moment.</p>
      </div>
    )
  }

  return (
    <>
      <div className="space-y-6">
        <AnimatePresence>
          {bookings.map(({ booking, event }) => (
            <motion.div
              key={booking.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.3 }}
              className="glass-hover rounded-2xl p-6"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Screenshot Preview */}
                <div
                  className="relative aspect-video rounded-xl overflow-hidden cursor-pointer group"
                  onClick={() => {
                    playClick()
                    setSelectedImage(booking.screenshot_url)
                  }}
                >
                  <Image
                    src={booking.screenshot_url}
                    alt="Payment screenshot"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <ZoomIn className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* Booking Details */}
                <div className="lg:col-span-2">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold mb-1">{event.title}</h3>
                      <p className="text-white/60 text-sm">
                        {new Date(event.date).toLocaleDateString()} • {event.venue}
                      </p>
                    </div>
                    <span className="text-2xl font-bold text-accent-pink">${event.price.toFixed(2)}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-white/60 text-sm mb-1">Ticket Code</p>
                      <p className="font-mono font-bold text-accent-pink">{booking.ticket_code}</p>
                    </div>
                    <div>
                      <p className="text-white/60 text-sm mb-1">User</p>
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-white/60" />
                        <p className="font-semibold">{booking.user_id}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-white/60 text-sm mb-1">Booking ID</p>
                      <p className="font-semibold text-sm">{booking.id}</p>
                    </div>
                    <div>
                      <p className="text-white/60 text-sm mb-1">Submitted</p>
                      <p className="font-semibold text-sm">
                        {new Date(booking.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      onClick={() => handleApprove(booking.id, booking.ticket_code)}
                      disabled={processingId === booking.id}
                      className="flex-1 bg-green-500/20 hover:bg-green-500/30 text-green-400 border border-green-500/50"
                    >
                      {processingId === booking.id ? (
                        'Processing...'
                      ) : (
                        <>
                          <CheckCircle2 className="w-4 h-4 mr-2" />
                          Approve
                        </>
                      )}
                    </Button>
                    <Button
                      onClick={() => {
                        playClick()
                        setRejectingId(booking.id)
                      }}
                      disabled={processingId === booking.id}
                      variant="outline"
                      className="flex-1 bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/50"
                    >
                      <XIcon className="w-4 h-4 mr-2" />
                      Reject
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Screenshot Modal */}
      <Dialog open={selectedImage !== null} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="bg-midnight-light border-white/20 max-w-4xl">
          {selectedImage && (
            <div className="relative">
              <Image
                src={selectedImage}
                alt="Payment screenshot"
                width={800}
                height={600}
                className="w-full rounded-lg"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Reject Reason Modal */}
      <Dialog open={rejectingId !== null} onOpenChange={() => setRejectingId(null)}>
        <DialogContent className="bg-midnight-light border-white/20">
          <h2 className="text-2xl font-bold mb-4">Reject Booking</h2>
          <p className="text-white/70 mb-4">
            Please provide a reason for rejecting this booking (optional):
          </p>
          <Textarea
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            placeholder="e.g., Payment proof unclear, incorrect amount, etc."
            className="bg-white/5 border-white/20 mb-4"
            rows={4}
          />
          <div className="flex gap-3">
            <Button
              onClick={() => {
                playClick()
                setRejectingId(null)
                setRejectReason('')
              }}
              variant="outline"
              className="flex-1 border-white/20 hover:bg-white/10"
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (rejectingId) {
                  const booking = bookings.find(b => b.booking.id === rejectingId)
                  if (booking) {
                    handleReject(rejectingId, booking.booking.ticket_code)
                  }
                }
              }}
              className="flex-1 bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/50"
            >
              Confirm Reject
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
