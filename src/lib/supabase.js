import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// Browser client: keeps the visitor's session in localStorage and refreshes it.
// The publishable key is safe to ship; Row Level Security decides what it can do.
export const supabase = createClient(url, key, {
  auth: { persistSession: typeof window !== "undefined", autoRefreshToken: typeof window !== "undefined", detectSessionInUrl: true },
});

// Server-side client acting as the visitor whose access token is passed in
// (or anonymously when there is none). A new one per request, never shared.
export const createServerSupabase = (accessToken) =>
  createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    global: { headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {} },
  });

// Public bucket used by the admin photo upload (see the SQL in the setup notes).
export const MEDIA_BUCKET = "media";
