import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const BirthdayGiftContext = createContext(null)
const STORAGE_KEY = 'amanda-birthday-gift-session-v2'

const initialState = {
  scene: 'letter',
  activeWindow: null,
  visited: [],
  notes: [],
  photoSession: { step: 0, selected: [], frame: 'white' },
}

function readState() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY))
    return saved && typeof saved === 'object' ? { ...initialState, ...saved, activeWindow: null } : initialState
  } catch { return initialState }
}

export function BirthdayGiftProvider({ children }) {
  const [state, setState] = useState(readState)

  const persist = useCallback((updater) => {
    setState((previous) => {
      const next = typeof updater === 'function' ? updater(previous) : updater
      try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next)) } catch { /* storage optional */ }
      return next
    })
  }, [])

  const goToScene = useCallback((scene) => persist((previous) => ({ ...previous, scene, activeWindow: null })), [persist])
  const openWindow = useCallback((activeWindow) => setState((previous) => ({ ...previous, activeWindow })), [])
  const closeWindow = useCallback(() => setState((previous) => ({ ...previous, activeWindow: null })), [])
  const visit = useCallback((id) => persist((previous) => ({ ...previous, visited: previous.visited.includes(id) ? previous.visited : [...previous.visited, id] })), [persist])
  const updatePhotoSession = useCallback((patch) => persist((previous) => ({ ...previous, photoSession: { ...previous.photoSession, ...patch } })), [persist])
  const addNote = useCallback((note) => persist((previous) => ({ ...previous, notes: [...previous.notes, { id: Date.now(), text: note, createdAt: new Date().toISOString() }] })), [persist])
  const reset = useCallback(() => { try { window.localStorage.removeItem(STORAGE_KEY) } catch { /* optional */ } setState(initialState) }, [])

  const value = useMemo(() => ({ state, goToScene, openWindow, closeWindow, visit, updatePhotoSession, addNote, reset }), [state, goToScene, openWindow, closeWindow, visit, updatePhotoSession, addNote, reset])
  return <BirthdayGiftContext.Provider value={value}>{children}</BirthdayGiftContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBirthdayGift() {
  const value = useContext(BirthdayGiftContext)
  if (!value) throw new Error('useBirthdayGift must be used inside BirthdayGiftProvider')
  return value
}
