// [MOCK] - This file uses simulated data and local state.

'use client'

import { useState, useEffect } from 'react'
import { MOCK_USERS, type User } from '@/lib/mock-data'

// 🔄 SUPABASE_INTEGRATION_POINT: Replace with real Supabase Auth
// Future implementation:
// import { useUser, useAuth } from '@/lib/supabase/auth'
// const { user, signIn, signOut } = useAuth()

type MockAuthState = {
  user: User | null
  role: 'guest' | 'user' | 'admin'
  setRole: (role: 'guest' | 'user' | 'admin') => void
  isGuest: boolean
  isUser: boolean
  isAdmin: boolean
  isLoading: boolean
}

const STORAGE_KEY = 'mock-auth-role'

export function useMockAuth(): MockAuthState {
  const [role, setRoleState] = useState<'guest' | 'user' | 'admin'>('guest')
  const [isLoading, setIsLoading] = useState(true)

  // Load role from localStorage on mount
  useEffect(() => {
    const savedRole = localStorage.getItem(STORAGE_KEY) as 'guest' | 'user' | 'admin' | null
    if (savedRole && (savedRole === 'guest' || savedRole === 'user' || savedRole === 'admin')) {
      setRoleState(savedRole)
    }
    setIsLoading(false)
  }, [])

  // Save role to localStorage when it changes
  const setRole = (newRole: 'guest' | 'user' | 'admin') => {
    setRoleState(newRole)
    localStorage.setItem(STORAGE_KEY, newRole)
  }

  // Get current user based on role
  const user = role === 'guest' ? null : MOCK_USERS[role]

  return {
    user,
    role,
    setRole,
    isGuest: role === 'guest',
    isUser: role === 'user',
    isAdmin: role === 'admin',
    isLoading,
  }
}
