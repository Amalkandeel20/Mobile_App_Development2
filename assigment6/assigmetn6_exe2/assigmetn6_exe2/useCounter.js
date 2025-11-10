import { create } from 'zustand'
import AsyncStorage from '@react-native-async-storage/async-storage'

// single storage key
const KEY = 'counter-store:count'

// internal flag so we can skip saving once (for "memory-only" reset)
let suppressNextPersist = false

export const useCounter = create((set, get) => ({
  count: 0,
  hasHydrated: false,

  increase: () => set((s) => ({ count: s.count + 1 })),
  decrease: () => set((s) => ({ count: Math.max(0, s.count - 1) })),
  // normal reset that DOES persist (because subscriber saves on change)
  resetPersisted: () => set({ count: 0 }),

  // memory-only reset: skip saving for this change
  resetMemoryOnly: () => {
    suppressNextPersist = true
    set({ count: 0 })
  },

  // mark hydration complete
  _setHydrated: () => set({ hasHydrated: true }),
}))

// hydrate from storage (call once in App)
export async function initCounterFromStorage() {
  try {
    const raw = await AsyncStorage.getItem(KEY)
    if (raw != null) {
      const parsed = JSON.parse(raw)
      if (typeof parsed === 'number') {
        useCounter.setState({ count: parsed })
      }
    }
  } catch (e) {
    // ignore read errors in demo
  } finally {
    useCounter.getState()._setHydrated()
  }
}

// subscribe ONCE to save any changes (except when suppressed)
let hasSubscribed = false
if (!hasSubscribed) {
  hasSubscribed = true
  useCounter.subscribe((state, prev) => {
    if (suppressNextPersist) {
      suppressNextPersist = false
      return // skip saving this one change
    }
    // persist latest count
    AsyncStorage.setItem(KEY, JSON.stringify(state.count)).catch(() => {})
  })
}
