import { useEffect, useState } from 'react'

function readValue(key, initialValue) {
  try {
    const stored = window.localStorage.getItem(key)
    return stored === null ? initialValue : JSON.parse(stored)
  } catch {
    // Missing, unreadable or corrupted JSON: fall back to the default.
    return initialValue
  }
}

/**
 * Same call shape as useState, but the value is read from and written to
 * localStorage. Every component calling this hook owns its own copy of the state.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readValue(key, initialValue))

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage may be full or disabled; the app keeps working in memory.
    }
  }, [key, value])

  return [value, setValue]
}
