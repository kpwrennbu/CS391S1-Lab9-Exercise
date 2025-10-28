import '../styles/globals.css'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { supabase } from '../lib/supabaseClient'

export default function MyApp({ Component, pageProps }) {
  const router = useRouter()
  const [user, setUser] = useState(null)

  useEffect(() => {
    // TODO(1): Initialize user and subscribe to auth state changes
    supabase.auth.getUser().then(({ data }) => setUser(data?.user ?? null)) // ANSWER(1a)
    const { data: sub } = supabase.auth.onAuthStateChange((_evt, session) => {
      setUser(session?.user ?? null) // ANSWER(1b)
    })
    return () => sub?.subscription?.unsubscribe?.() // ANSWER(1c)
  }, [])

  async function handleSignOut() {
    // TODO(2): Sign the user out and send them to /signin
    await supabase.auth.signOut() // ANSWER(2a)
    router.replace('/signin')     // ANSWER(2b)
  }

  return (
    <div className="container">
      <nav>
        <Link href="/signin">Sign In</Link>
        <Link href="/register">Register</Link>
        <Link href="/dashboard">Dashboard</Link>
        <span className="right">
          {user ? (
            <>
              <small>{user.email}</small>
              <button onClick={handleSignOut} style={{ marginLeft: '0.5rem' }}>Sign out</button>
            </>
          ) : <small>Not signed in</small>}
        </span>
      </nav>
      <Component {...pageProps} user={user} />
    </div>
  )
}
