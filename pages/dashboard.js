import { useEffect } from 'react'
import { useRouter } from 'next/router'
import { supabase } from '../lib/supabaseClient'

export default function Dashboard() {
  const router = useRouter()

  useEffect(() => {
    async function ensureAuth() {
      // TODO(6): If no current user, redirect to /signin
      const { data } = await supabase.auth.getUser() // ANSWER(6a)
      if (!data?.user) router.replace('/signin')     // ANSWER(6b)
    }
    ensureAuth()
  }, [router])

  return (
    <main>
      <h2>Dashboard</h2>
      <p>Welcome! You are authenticated. Replace this with your app content.</p>
    </main>
  )
}
