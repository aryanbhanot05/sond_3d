// [MOCK] - This file uses simulated data and local state.

'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useMockAuth } from '@/hooks/use-mock-auth'
import { useMockData } from '@/hooks/use-mock-data'
import { useAudio } from '@/hooks/use-audio'
import { getMockEvents, type Event } from '@/lib/mock-data'
import { BookingModal } from '@/components/shared/booking-modal'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Calendar, MapPin, Users, DollarSign } from 'lucide-react'
import { toast } from 'sonner'
import Image from 'next/image'

// 🔄 SUPABASE_INTEGRATION_POINT: Replace with real Supabase query
// Future: const { data: events } = await supabase.from('events').select('*')

export default function EventsPage() {
  const { isGuest } = useMockAuth()
  const { playClick } = useAudio()
  const { data: events, loading } = useMockData(getMockEvents, 'events')
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('available')

  const handleBookClick = (event: Event) => {
    playClick()

    if (isGuest) {
      toast.error('Please log in to book events')
      return
    }

    if (event.available === 0) {
      toast.error('This event is sold out')
      return
    }

    setSelectedEvent(event)
    setIsModalOpen(true)
  }

  const handleBookingSuccess = (ticketCode: string) => {
    toast.success(`Booking submitted! Ticket code: ${ticketCode}`)
  }

  const filterEvents = (status: Event['status']) => {
    return events?.filter(e => e.status === status) || []
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="glass rounded-2xl p-6 animate-pulse">
              <div className="h-48 bg-white/10 rounded-xl mb-4"></div>
              <div className="h-4 bg-white/10 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-white/10 rounded w-1/2"></div>
            </div>
          ))}
        </div>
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
        <h1 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-accent-pink to-accent-indigo bg-clip-text text-transparent">
          Discover Events
        </h1>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 bg-white/10">
            <TabsTrigger value="available" onClick={playClick} className="data-[state=active]:bg-accent-pink">
              Available
            </TabsTrigger>
            <TabsTrigger value="upcoming" onClick={playClick} className="data-[state=active]:bg-accent-pink">
              Upcoming
            </TabsTrigger>
            <TabsTrigger value="past" onClick={playClick} className="data-[state=active]:bg-accent-pink">
              Past
            </TabsTrigger>
          </TabsList>

          <TabsContent value="available" className="mt-8">
            <EventGrid events={filterEvents('available')} onBookClick={handleBookClick} />
          </TabsContent>

          <TabsContent value="upcoming" className="mt-8">
            <EventGrid events={filterEvents('upcoming')} onBookClick={handleBookClick} />
          </TabsContent>

          <TabsContent value="past" className="mt-8">
            <EventGrid events={filterEvents('past')} onBookClick={handleBookClick} />
          </TabsContent>
        </Tabs>
      </motion.div>

      <BookingModal
        event={selectedEvent}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleBookingSuccess}
      />
    </div>
  )
}

function EventGrid({ events, onBookClick }: { events: Event[]; onBookClick: (event: Event) => void }) {
  const { playClick } = useAudio()

  if (events.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-white/70">No events in this category</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {events.map((event, index) => (
        <motion.div
          key={event.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ scale: 1.02, y: -4 }}
          className="glass-hover rounded-2xl overflow-hidden cursor-pointer"
          onClick={playClick}
        >
          <div className="relative h-48 bg-white/5">
            <Image
              src={event.ticket_bg_url}
              alt={event.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-transparent" />
            <div className="absolute top-4 right-4">
              {event.available === 0 ? (
                <span className="bg-red-500/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold">
                  SOLD OUT
                </span>
              ) : (
                <span className="bg-green-500/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold">
                  {event.available} / {event.capacity} available
                </span>
              )}
            </div>
          </div>

          <div className="p-6">
            <h3 className="text-xl font-bold mb-2">{event.title}</h3>
            <p className="text-white/60 text-sm mb-4 line-clamp-2">{event.description}</p>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-white/70 text-sm">
                <Calendar className="w-4 h-4" />
                {new Date(event.date).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </div>
              <div className="flex items-center gap-2 text-white/70 text-sm">
                <MapPin className="w-4 h-4" />
                {event.venue}
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-white/70 text-sm">
                  <DollarSign className="w-4 h-4" />
                  <span className="text-xl font-bold text-accent-pink">${event.price.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <Button
              onClick={(e) => {
                e.stopPropagation()
                onBookClick(event)
              }}
              disabled={event.available === 0}
              className="w-full bg-gradient-to-r from-accent-pink to-accent-pink-light hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {event.available === 0 ? 'Sold Out' : 'Book Now'}
            </Button>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
