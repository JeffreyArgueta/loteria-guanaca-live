import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

let pending: Promise<string> | null = null

const ensureSession = () =>
  (pending ??= (async () => {
    const { data } = await supabase.auth.getSession()
    if (data.session) return data.session.user.id
    const { data: anon, error } = await supabase.auth.signInAnonymously()
    if (error) throw error
    return anon.user!.id
  })())

export function useSession() {
  const [userId, setUserId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    ensureSession().then(setUserId, (e) => {
      pending = null
      setError(e.message)
    })
  }, [])

  return { userId, error }
}
