// [MOCK] - This file uses simulated data and local state.

'use client'

import { useState, useEffect, useCallback } from 'react'

// 🔄 SUPABASE_INTEGRATION_POINT: Replace with real Supabase queries
// Future implementation:
// import { useQuery } from '@tanstack/react-query'
// const { data, isLoading, error, refetch } = useQuery({
//   queryKey: [key],
//   queryFn: fetcher
// })

type MockDataState<T> = {
  data: T | null
  loading: boolean
  error: Error | null
  refetch: () => Promise<void>
}

const cache = new Map<string, any>()

export function useMockData<T>(
  fetcher: () => Promise<T>,
  key: string,
  options?: { skip?: boolean }
): MockDataState<T> {
  const [data, setData] = useState<T | null>(cache.get(key) || null)
  const [loading, setLoading] = useState(!cache.has(key))
  const [error, setError] = useState<Error | null>(null)

  const fetchData = useCallback(async () => {
    if (options?.skip) {
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      setError(null)
      const result = await fetcher()
      setData(result)
      cache.set(key, result)
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'))
    } finally {
      setLoading(false)
    }
  }, [fetcher, key, options?.skip])

  useEffect(() => {
    if (!options?.skip) {
      fetchData()
    }
  }, [fetchData, options?.skip])

  return {
    data,
    loading,
    error,
    refetch: fetchData,
  }
}
