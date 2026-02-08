// [MOCK] - This file uses simulated data and local state.

import { BookingStepper } from '@/components/shared/booking-stepper'

export default function HomePage() {
  return (
    <div className="container mx-auto px-4">
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-accent-pink to-accent-indigo bg-clip-text text-transparent">
            Welcome to Arydew Events
          </h1>
          <p className="text-xl text-white/70">
            Your gateway to unforgettable experiences
          </p>
        </div>

        {/* Booking Stepper */}
        <BookingStepper />

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="glass-hover rounded-xl p-6 text-center">
            <p className="text-3xl font-bold text-accent-pink mb-2">12</p>
            <p className="text-white/70">Available Events</p>
          </div>
          <div className="glass-hover rounded-xl p-6 text-center">
            <p className="text-3xl font-bold text-accent-indigo mb-2">500+</p>
            <p className="text-white/70">Happy Customers</p>
          </div>
          <div className="glass-hover rounded-xl p-6 text-center">
            <p className="text-3xl font-bold text-accent-pink-light mb-2">24/7</p>
            <p className="text-white/70">Support</p>
          </div>
        </div>
      </div>
    </div>
  )
}
