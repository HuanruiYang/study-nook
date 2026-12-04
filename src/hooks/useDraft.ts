import { useState } from 'react'
export function useDraft(key: string) {
  const [draft, setDraft] = useState(() => ({ key, value: localStorage.getItem(key) ?? '' }))
  const value = draft.key === key ? draft.value : localStorage.getItem(key) ?? ''
  function update(next: string) { localStorage.setItem(key, next); setDraft({ key, value: next }) }
  return [value, update] as const
}
