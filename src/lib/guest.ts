const key = 'study-nook:guest'
export const isGuest = sessionStorage.getItem(key) === '1'

export const draftStorage = isGuest ? sessionStorage : localStorage

// Reload so every auth hook and storage operation uses the same session mode.
export function switchGuestMode(enabled: boolean) {
  if (enabled) sessionStorage.setItem(key, '1')
  else {
    sessionStorage.removeItem(key)
    for (const name of Object.keys(sessionStorage)) {
      if (/^nook-(draft|quote):guest:/.test(name)) sessionStorage.removeItem(name)
      if (name.startsWith('shufang_') && name.endsWith(':guest')) sessionStorage.removeItem(name)
    }
  }
  window.history.replaceState(null, '', enabled ? '#/' : '#/login')
  window.location.reload()
}
