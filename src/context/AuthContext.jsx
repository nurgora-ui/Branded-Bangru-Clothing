import { createContext, useContext, useState, useCallback, useRef } from "react";
import { supabase } from "../lib/supabase";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("bb_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(false);

  const signUp = async (email, password, name) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    const account = { id: "local_" + Date.now(), email, name };
    localStorage.setItem("bb_user", JSON.stringify(account));
    setUser(account);
    setLoading(false);
    return { user: account, error: null };
  };

  const signIn = async (email, password) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    const account = { id: "local_" + Date.now(), email, name: email.split("@")[0] };
    localStorage.setItem("bb_user", JSON.stringify(account));
    setUser(account);
    setLoading(false);
    return { user: account, error: null };
  };

  const googleReturnHandled = useRef(false);

  const signInWithGoogle = useCallback(async () => {
    if (!supabase) {
      return {
        error: new Error(
          "Google sign-in is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env, then enable the Google provider in Supabase Auth."
        ),
      };
    }
    sessionStorage.setItem("bb_google_return_at", String(Date.now()));
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}${window.location.pathname}` },
    });
    if (error) {
      sessionStorage.removeItem("bb_google_return_at");
      return { error };
    }
    return { user: null, error: null };
  }, []);

  const handleGoogleReturn = useCallback(async () => {
    if (!supabase || googleReturnHandled.current) return false;
    googleReturnHandled.current = true;
    for (let attempt = 0; attempt < 12; attempt += 1) {
      const { data, error } = await supabase.auth.getSession();
      if (error) throw error;
      if (data.session) {
        const meta = data.session.user.user_metadata || {};
        const account = {
          id: data.session.user.id,
          email: data.session.user.email,
          name: meta.full_name || meta.name || (data.session.user.email || "").split("@")[0],
          avatar: meta.avatar_url,
        };
        localStorage.setItem("bb_user", JSON.stringify(account));
        setUser(account);
        return true;
      }
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
    return false;
  }, []);

  const signOut = async () => {
    if (supabase) await supabase.auth.signOut().catch(() => {});
    localStorage.removeItem("bb_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut, isAuthenticated: !!user, signInWithGoogle, handleGoogleReturn }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
