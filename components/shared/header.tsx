// [MOCK] - This file uses simulated data and local state.

'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { useMockAuth } from '@/hooks/use-mock-auth'
import { useAudio } from '@/hooks/use-audio'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { User, ShieldCheck, UserCircle, Volume2, VolumeX } from 'lucide-react'

export function Header() {
  const pathname = usePathname()
  const { user, role, setRole, isGuest } = useMockAuth()
  const { enabled: audioEnabled, setEnabled: setAudioEnabled, playClick } = useAudio()

  const handleRoleChange = (newRole: 'guest' | 'user' | 'admin') => {
    playClick()
    setRole(newRole)
  }

  const toggleAudio = () => {
    playClick()
    setAudioEnabled(!audioEnabled)
  }

  const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => {
    const isActive = pathname === href
    return (
      <Link
        href={href}
        onClick={playClick}
        className={`px-4 py-2 rounded-lg transition-all hover:bg-white/10 ${
          isActive ? 'bg-white/10 text-accent-pink' : 'text-white/70 hover:text-white'
        }`}
      >
        {children}
      </Link>
    )
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" onClick={playClick} className="text-xl font-bold text-white hover:text-accent-pink transition-colors">
            ARYDEW EVENTS
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-2">
            <NavLink href="/">Home</NavLink>
            <NavLink href="/events">Events</NavLink>
            {!isGuest && <NavLink href="/tickets">Tickets</NavLink>}
            {role === 'admin' && <NavLink href="/admin">Admin</NavLink>}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-2">
            {/* Audio Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleAudio}
              className="text-white/70 hover:text-white hover:bg-white/10"
              title={audioEnabled ? 'Disable audio' : 'Enable audio'}
            >
              {audioEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
            </Button>

            {/* Auth Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-white/90 hover:text-white hover:bg-white/10">
                  {role === 'guest' && <UserCircle className="mr-2 h-5 w-5" />}
                  {role === 'user' && <User className="mr-2 h-5 w-5" />}
                  {role === 'admin' && <ShieldCheck className="mr-2 h-5 w-5" />}
                  {user ? user.name : 'Guest'}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-midnight-light border-white/20">
                <DropdownMenuLabel className="text-white/90">Switch Role</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-white/20" />
                <DropdownMenuItem
                  onClick={() => handleRoleChange('guest')}
                  className={`cursor-pointer ${role === 'guest' ? 'bg-accent-pink/20 text-accent-pink' : 'text-white/70 hover:text-white hover:bg-white/10'}`}
                >
                  <UserCircle className="mr-2 h-4 w-4" />
                  Guest
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleRoleChange('user')}
                  className={`cursor-pointer ${role === 'user' ? 'bg-accent-pink/20 text-accent-pink' : 'text-white/70 hover:text-white hover:bg-white/10'}`}
                >
                  <User className="mr-2 h-4 w-4" />
                  User
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleRoleChange('admin')}
                  className={`cursor-pointer ${role === 'admin' ? 'bg-accent-pink/20 text-accent-pink' : 'text-white/70 hover:text-white hover:bg-white/10'}`}
                >
                  <ShieldCheck className="mr-2 h-4 w-4" />
                  Admin
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  )
}
