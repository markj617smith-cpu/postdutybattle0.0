import { createClient } from "@supabase/supabase-js";

const url     = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// True only when both real keys are present.
export const isSupabaseConfigured =
  Boolean(url && anonKey &&
    url !== "your-project-url-here" &&
    anonKey !== "your-anon-public-key-here");

// Only create the client when keys exist — calling createClient("")
// causes network errors that crash the app in demo mode.
export const supabase = isSupabaseConfigured
  ? createClient(url, anonKey)
  : null;
