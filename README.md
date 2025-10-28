# Exercise: Build Basic Auth with Supabase (Email/Password)

In this exercise you’ll implement **Sign In** and **Register** pages and protect a **Dashboard** route.
The code includes `// TODO(#)` comments for each step. You’ll type the snippets during class.

## Setup
1) Create a Supabase project → Project Settings → **API** → copy:
   - Project URL
   - anon public key
2) Create `.env.local`:
   ```bash
   cp .env.local.example .env.local
   # set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
   ```
3) (Optional) Disable email confirmations (Auth → Providers → Email) for instant sign-in after register.
4) Install & run:
   ```bash
   npm i
   npm run dev
   # open http://localhost:3005
   ```

## What you’ll build
- `/signin` — sign in with email/password; on success → `/dashboard`
- `/register` — sign up; if confirmations off → `/dashboard`, else prompt to check email
- `/dashboard` — protected page; redirects to `/signin` if not authenticated

## TODO Guide (type these in with me)
- **TODO(0)** in `lib/supabaseClient.js`: create Supabase client from env vars
- **TODO(1)** in `pages/_app.js`: read initial user + subscribe to auth changes
- **TODO(2)** in `pages/_app.js`: sign out and redirect to `/signin`
- **TODO(3)** in `pages/index.js`: redirect `/` → `/signin`
- **TODO(4)** in `pages/signin.js`: sign in + redirect to `/dashboard`
- **TODO(5)** in `pages/register.js`: sign up + handle confirmations
- **TODO(6)** in `pages/dashboard.js`: protect the route (redirect if no user)

👉 When you’re stuck, open **README_ANSWERS.md** for exact snippets.
