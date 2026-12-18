import { draftStorage } from '../lib/guest'
import { useState } from 'react'
export function useDraft(key: string) {
  const [draft, setDraft] = useState(() => ({ key, value: draftStorage.getItem(key) ?? '' }))
  const value = draft.key === key ? draft.value : draftStorage.getItem(key) ?? ''
  function update(next: string) { draftStorage.setItem(key, next); setDraft({ key, value: next }) }
  return [value, update] as const
}
