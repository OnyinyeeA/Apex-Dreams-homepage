import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

if (!isSupabaseConfigured) {
  // eslint-disable-next-line no-console
  console.warn(
    'Supabase env vars are missing. Copy .env.example to .env and fill in ' +
    'your project URL and anon key — see README.md. Until then, products, ' +
    'careers, the contact form, and admin login will not work, but the ' +
    'rest of the site will still render.'
  )
}

// createClient() throws immediately if given an empty/invalid URL, which
// would crash the entire app before React even renders (a blank page with
// no visible error unless you open devtools). Falling back to a
// syntactically valid placeholder URL means the client can always be
// constructed — network calls made with it will simply fail, and each
// page already handles that by falling back to its empty state.
export const supabase = createClient(
  isSupabaseConfigured ? supabaseUrl : 'https://placeholder.supabase.co',
  isSupabaseConfigured ? supabaseAnonKey : 'placeholder-anon-key',
)
