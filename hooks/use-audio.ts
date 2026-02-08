// [MOCK] - This file uses simulated data and local state.

'use client'

import { useState, useEffect, useCallback, useRef } from 'react'

type AudioHook = {
  playClick: () => void
  playSuccess: () => void
  enabled: boolean
  setEnabled: (enabled: boolean) => void
}

const STORAGE_KEY = 'audio-enabled'
const THROTTLE_MS = 100 // Prevent audio spam

export function useAudio(): AudioHook {
  const [enabled, setEnabledState] = useState(true)
  const lastPlayTime = useRef<number>(0)
  const audioContextRef = useRef<AudioContext | null>(null)

  // Load audio preference from localStorage
  useEffect(() => {
    const savedEnabled = localStorage.getItem(STORAGE_KEY)
    if (savedEnabled !== null) {
      setEnabledState(savedEnabled === 'true')
    }
  }, [])

  // Initialize Web Audio API context
  useEffect(() => {
    if (typeof window !== 'undefined') {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
    }

    return () => {
      audioContextRef.current?.close()
    }
  }, [])

  const setEnabled = (newEnabled: boolean) => {
    setEnabledState(newEnabled)
    localStorage.setItem(STORAGE_KEY, String(newEnabled))
  }

  // Generate a simple click sound using Web Audio API
  const generateClickSound = useCallback(() => {
    if (!enabled || !audioContextRef.current) return

    const now = Date.now()
    if (now - lastPlayTime.current < THROTTLE_MS) return
    lastPlayTime.current = now

    const ctx = audioContextRef.current
    const oscillator = ctx.createOscillator()
    const gainNode = ctx.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(ctx.destination)

    oscillator.frequency.value = 800 // High pitched click
    oscillator.type = 'sine'

    gainNode.gain.setValueAtTime(0.1, ctx.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05)

    oscillator.start(ctx.currentTime)
    oscillator.stop(ctx.currentTime + 0.05)
  }, [enabled])

  // Generate a success sound using Web Audio API
  const generateSuccessSound = useCallback(() => {
    if (!enabled || !audioContextRef.current) return

    const now = Date.now()
    if (now - lastPlayTime.current < THROTTLE_MS) return
    lastPlayTime.current = now

    const ctx = audioContextRef.current
    const oscillator = ctx.createOscillator()
    const gainNode = ctx.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(ctx.destination)

    oscillator.frequency.setValueAtTime(523.25, ctx.currentTime) // C5
    oscillator.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1) // E5
    oscillator.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2) // G5
    oscillator.type = 'sine'

    gainNode.gain.setValueAtTime(0.15, ctx.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3)

    oscillator.start(ctx.currentTime)
    oscillator.stop(ctx.currentTime + 0.3)
  }, [enabled])

  return {
    playClick: generateClickSound,
    playSuccess: generateSuccessSound,
    enabled,
    setEnabled,
  }
}
