import { useSyncExternalStore } from 'react'
import { LIBRARY_SYNC_EVENT } from '../lib/localStore'
let version = 0
const subscribe = (callback: () => void) => {
  const listener = () => { version++; callback() }
  window.addEventListener(LIBRARY_SYNC_EVENT, listener)
  return () => window.removeEventListener(LIBRARY_SYNC_EVENT, listener)
}
export function useLibrary() { return useSyncExternalStore(subscribe, () => version) }
