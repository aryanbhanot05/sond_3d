// [MOCK] - This file uses simulated data and local state.

'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Calendar, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAudio } from '@/hooks/use-audio'
import type { Booking, Event } from '@/lib/mock-data'
import QRCode from 'qrcode'
import Image from 'next/image'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

type TicketCardProps = {
  booking: Booking
  event: Event
}

export function TicketCard({ booking, event }: TicketCardProps) {
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('')
  const [isExporting, setIsExporting] = useState(false)
  const { playClick, playSuccess } = useAudio()

  // Generate QR code
  useState(() => {
    QRCode.toDataURL(booking.ticket_code, { width: 150 }).then(setQrCodeUrl)
  })

  const exportToPDF = async () => {
    playClick()
    setIsExporting(true)

    try {
      const ticketElement = document.getElementById(`ticket-${booking.id}`)
      if (!ticketElement) return

      // Capture ticket as image
      const canvas = await html2canvas(ticketElement, {
        scale: 2,
        backgroundColor: null,
      })

      // Convert to PDF
      const pdf = new jsPDF('portrait', 'mm', 'a6')
      const imgData = canvas.toDataURL('image/png')
      pdf.addImage(imgData, 'PNG', 0, 0, 105, 148) // A6 dimensions
      pdf.save(`arydew-ticket-${booking.ticket_code}.pdf`)

      playSuccess()
    } catch (error) {
      console.error('Export failed:', error)
      alert('Failed to export PDF. Please try again.')
    } finally {
      setIsExporting(false)
    }
  }

  const statusColors = {
    approved: 'bg-green-500/20 text-green-400 border-green-500/50',
    payment_uploaded: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50',
    pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50',
    rejected: 'bg-red-500/20 text-red-400 border-red-500/50',
  }

  const statusLabels = {
    approved: 'Approved',
    payment_uploaded: 'Pending',
    pending: 'Pending',
    rejected: 'Rejected',
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.02 }}
      className="glass-hover rounded-2xl overflow-hidden"
    >
      {/* Ticket Display */}
      <div
        id={`ticket-${booking.id}`}
        className="relative h-80 bg-gradient-to-br from-midnight to-midnight-light p-6 flex flex-col justify-between"
        style={{
          backgroundImage: `url(${event.ticket_bg_url})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Dark overlay for text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/80 to-midnight/60" />

        <div className="relative z-10">
          {/* Event Title */}
          <h3 className="text-2xl font-bold mb-2">{event.title}</h3>

          {/* Event Details */}
          <div className="space-y-1 text-sm text-white/80">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {new Date(event.date).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric'
              })}
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              {event.venue}
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-end justify-between">
          {/* Ticket Code */}
          <div>
            <p className="text-xs text-white/60 mb-1">Ticket Code</p>
            <p className="text-2xl font-bold font-mono tracking-wider text-accent-pink">
              {booking.ticket_code}
            </p>
          </div>

          {/* QR Code */}
          {qrCodeUrl && (
            <div className="bg-white p-2 rounded-lg">
              <Image src={qrCodeUrl} alt="Ticket QR Code" width={80} height={80} />
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 flex items-center justify-between">
        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusColors[booking.status]}`}>
          {statusLabels[booking.status]}
        </span>

        {booking.status === 'approved' && (
          <Button
            onClick={exportToPDF}
            disabled={isExporting}
            size="sm"
            className="bg-white/10 hover:bg-white/20"
          >
            {isExporting ? (
              'Exporting...'
            ) : (
              <>
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </>
            )}
          </Button>
        )}
      </div>
    </motion.div>
  )
}
