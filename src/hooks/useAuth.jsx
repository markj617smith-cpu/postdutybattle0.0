import { useState, useEffect, useCallback, createContext, useContext } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabase";
import * as api from "../lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const demoMode = !isSupabaseConfigured;

  const [session,      setSession]      = useState(null);
  const [account,      setAccount]      = useState(null);
  const [profile,      setProfile]      = useState(null);
  const [demoVerified, setDemoVerified] = useState(false);
  // In demo mode loading starts false — no async needed.
  const [loading, setLoading] = useState(!demoMode);

  const loadIdentity = useCallback(async (userId) => {
    const { account } = await api.getMyAccount(userId);
    setAccount(account ?? null);
    const { profile } = await api.getMyProfile(userId);
    setProfile(profile ?? null);
  }, []);

  useEffect(() => {
    // Demo mode: nothing to load.
    if (demoMode) return;

    let active = true;
    api.getSession().then(async ({ session }) => {
      if (!active) return;
      setSession(session);
      if (session?.user) await loadIdentity(session.user.id);
      setLoading(false);
    }).catch(() => setLoading(false)); // never hang on network error

    const { data: sub } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setSession(session);
      if (session?.user) await loadIdentity(session.user.id);
      else { setAccount(null); setProfile(null); }
    });

    return () => { active = false; sub?.subscription?.unsubscribe(); };
  }, [demoMode, loadIdentity]);

  const refresh = useCallback(async () => {
    if (demoMode || !session?.user) return;
    await loadIdentity(session.user.id);
  }, [demoMode, session, loadIdentity]);

  const value = {
    session, account, profile, loading, demoMode,
    verified: demoMode ? demoVerified : account?.verification_status === "verified",
    setDemoVerified,
    async signUp(args) {
      if (demoMode) return { error: null };
      return api.signUp(args);
    },
    async signIn(args) {
      if (demoMode) return { error: null };
      return api.signIn(args);
    },
    async signOut() {
      if (demoMode) { setDemoVerified(false); return; }
      await api.signOut();
      setSession(null); setAccount(null); setProfile(null);
    },
    refresh,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
