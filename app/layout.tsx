// [MOCK] - This file uses simulated data and local state.

import type { Metadata } from 'next'
import { BackgroundOrbs } from '@/components/shared/background-orbs'
import { Header } from '@/components/shared/header'
import { ToasterWrapper } from '@/components/shared/toaster-wrapper'
import './globals.css'

export const metadata: Metadata = {
  title: 'Arydew Events - Book Your Experience',
  description: 'Discover and book amazing events with Arydew Events platform',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body>
        <BackgroundOrbs />
        <Header />
        <main className="relative z-10 min-h-screen pt-24 pb-12">
          {children}
        </main>
        <ToasterWrapper />
      </body>
    </html>
  )
}
