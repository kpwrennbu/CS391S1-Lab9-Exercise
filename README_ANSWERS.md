# Answer Key — Supabase Auth Exercise

**TODO(0)** — `lib/supabaseClient.js`
```js
export const supabase = createClient(url, key);
```

**TODO(1)** — `pages/_app.js` (init + subscribe)
```js
supabase.auth.getUser().then(({ data }) => setUser(data?.user ?? null))
const { data: sub } = supabase.auth.onAuthStateChange((_evt, session) => {
  setUser(session?.user ?? null)
})
return () => sub?.subscription?.unsubscribe?.()
```

**TODO(2)** — `pages/_app.js` (sign out + redirect)
```js
await supabase.auth.signOut()
router.replace('/signin')
```

**TODO(3)** — `pages/index.js` (redirect root)
```js
router.replace('/signin')
```

**TODO(4)** — `pages/signin.js` (sign in + go dashboard)
```js
const { error } = await supabase.auth.signInWithPassword({ email, password })
if (error) setMessage(error.message)
else router.push('/dashboard')
```

**TODO(5)** — `pages/register.js` (sign up; confirmations)
```js
const { data, error } = await supabase.auth.signUp({ email, password })
if (error) setMessage(error.message)
else {
  if (data.session) {
    router.replace('/dashboard')
  } else {
    setMessage('Check your email to confirm, then sign in.')
  }
}
```

**TODO(6)** — `pages/dashboard.js` (route guard)
```js
const { data } = await supabase.auth.getUser()
if (!data?.user) router.replace('/signin')
```
