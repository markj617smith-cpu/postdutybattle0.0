import { supabase, isSupabaseConfigured } from "./supabase";

// Guard — all api calls return a safe no-op in demo mode.
const noSupabase = { data: null, error: { message: "Demo mode — Supabase not configured." } };
const guard = () => !isSupabaseConfigured || !supabase;

export async function signUp({ email, password, legalName, branch }) {
  if (guard()) return { data: null, error: null };
  return supabase.auth.signUp({ email, password, options: { data: { legal_name: legalName, branch } } });
}

export async function signIn({ email, password }) {
  if (guard()) return { data: null, error: null };
  return supabase.auth.signInWithPassword({ email, password });
}

export async function signOut() {
  if (guard()) return { error: null };
  return supabase.auth.signOut();
}

export async function getSession() {
  if (guard()) return { session: null, error: null };
  const { data, error } = await supabase.auth.getSession();
  return { session: data?.session ?? null, error };
}

export async function getMyAccount(userId) {
  if (guard()) return { account: null, error: null };
  const { data, error } = await supabase.from("accounts").select("*").eq("id", userId).single();
  return { account: data, error };
}

export async function submitVerification(userId, method) {
  if (guard()) return { account: null, error: null };
  const { data, error } = await supabase.from("accounts")
    .update({ verification_status: "pending", verification_method: method })
    .eq("id", userId).select().single();
  return { account: data, error };
}

export async function markVerified(userId) {
  if (guard()) return { account: null, error: null };
  const { data, error } = await supabase.from("accounts")
    .update({ verification_status: "verified", verified_at: new Date().toISOString() })
    .eq("id", userId).select().single();
  return { account: data, error };
}

export async function createProfile(userId, { callsign, branch, serviceEra }) {
  if (guard()) return { profile: null, error: null };
  const { data, error } = await supabase.from("profiles")
    .insert({ id: userId, callsign, branch, service_era: serviceEra, is_verified: true })
    .select().single();
  return { profile: data, error };
}

export async function getMyProfile(userId) {
  if (guard()) return { profile: null, error: null };
  const { data, error } = await supabase.from("profiles").select("*").eq("id", userId).maybeSingle();
  return { profile: data, error };
}

export async function updateProfile(userId, fields) {
  if (guard()) return { profile: null, error: null };
  const { data, error } = await supabase.from("profiles").update(fields).eq("id", userId).select().single();
  return { profile: data, error };
}

export async function isCallsignTaken(callsign) {
  if (guard()) return { taken: false, error: null };
  const { data, error } = await supabase.from("profiles").select("id").ilike("callsign", callsign).maybeSingle();
  return { taken: Boolean(data), error };
}
