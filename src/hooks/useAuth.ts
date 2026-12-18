import { useState, useEffect } from 'react'
import type { User, Session } from '@supabase/supabase-js'
import { hasSupabaseConfig, supabase } from '../lib/supabase'

import { isGuest, switchGuestMode } from '../lib/guest'
const DEV_MODE = isGuest || import.meta.env.VITE_DEV_MODE === 'true' || !hasSupabaseConfig
const DEV_SESSION_KEY = 'shufang_dev_session'

export const isDevMode = DEV_MODE

function cleanAuthRedirectUrl() {
  const cleanUrl = `${window.location.origin}${window.location.pathname}${window.location.hash || '#/'}`
  window.history.replaceState({}, document.title, cleanUrl)
}

function makeDevUser(email: string): User {
  return {
    id: isGuest ? 'guest' : 'dev-user-001',
    email,
    app_metadata: {},
    user_metadata: {},
    aud: 'authenticated',
    created_at: new Date().toISOString(),
  } as User
}

function makeDevSession(email: string): Session {
  const user = makeDevUser(email)
  return { user, access_token: 'dev', refresh_token: 'dev', expires_in: 999999, token_type: 'bearer' } as Session
}

let cachedSession: Session | null = null
function initialSession() {
  if (isGuest) return makeDevSession('游客体验')
  if (DEV_MODE) {
    const email = localStorage.getItem(DEV_SESSION_KEY)
    return email ? makeDevSession(email) : null
  }
  return cachedSession
}
export function useAuth() {
  const [user, setUser] = useState<User | null>(() => initialSession()?.user ?? null)
  const [session, setSession] = useState<Session | null>(() => initialSession())
  const [loading, setLoading] = useState(!DEV_MODE)

  useEffect(() => {
    if (DEV_MODE) return

    async function loadSession() {
      const code = new URLSearchParams(window.location.search).get('code')
      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code)
        cleanAuthRedirectUrl()
        if (error) console.warn('Magic link sign-in failed:', error)
      }

      const { data: { session } } = await supabase.auth.getSession()
      cachedSession = session
      setSession(session)
      setUser(session?.user ?? null)
      setLoading(false)
    }

    void loadSession()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      cachedSession = session
      setSession(session)
      setUser(session?.user ?? null)
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  async function signInWithPassword(email: string, password: string) {
    if (DEV_MODE) {
      localStorage.setItem(DEV_SESSION_KEY, email)
      const sess = makeDevSession(email)
      cachedSession = sess
        setSession(sess)
      setUser(sess.user)
      return { error: null, session: sess }
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (data.session) {
      cachedSession = data.session
      setSession(data.session)
      setUser(data.session.user)
    }

    return { error, session: data.session }
  }

  async function signUpWithPassword(email: string, password: string) {
    if (DEV_MODE) {
      localStorage.setItem(DEV_SESSION_KEY, email)
      const sess = makeDevSession(email)
      cachedSession = sess
        setSession(sess)
      setUser(sess.user)
      return { error: null, session: sess }
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    })

    if (data.session) {
      cachedSession = data.session
      setSession(data.session)
      setUser(data.session.user)
    }

    return { error, session: data.session }
  }

  async function signOut() {
    if (isGuest) return switchGuestMode(false)
    if (DEV_MODE) {
      localStorage.removeItem(DEV_SESSION_KEY)
      cachedSession = null
      setSession(null)
      setUser(null)
      return
    }
    await supabase.auth.signOut()
  }

  return { user, session, loading, signInWithPassword, signUpWithPassword, signOut }
}
