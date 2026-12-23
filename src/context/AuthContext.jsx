import { createContext, useContext, useState, useCallback, useEffect, useRef } from "react";
import { supabase } from "../lib/supabase";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const googleReturnHandled = useRef(false);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === "SIGNED_IN" || event === "TOKEN_REFRESHED") {
        if (session?.user) {
          const account = {
            id: session.user.id,
            email: session.user.email,
            name: session.user.user_metadata?.full_name || session.user.user_metadata?.name || (session.user.email || "").split("@")[0],
            avatar: session.user.user_metadata?.avatar_url,
          };
          localStorage.setItem("bb_user", JSON.stringify(account));
          setUser(account);
        }
      } else if (event === "SIGNED_OUT") {
        localStorage.removeItem("bb_user");
        setUser(null);
      } else if (event === "INITIAL_SESSION" || event === "INITIALIZING") {
        if (session?.user) {
          const account = {
            id: session.user.id,
            email: session.user.email,
            name: session.user.user_metadata?.full_name || session.user.user_metadata?.name || (session.user.email || "").split("@")[0],
            avatar: session.user.user_metadata?.avatar_url,
          };
          localStorage.setItem("bb_user", JSON.stringify(account));
          setUser(account);
        }
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const signUp = useCallback(async (email, password, name) => {
    setLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
      },
    });

    if (error) {
      setLoading(false);
      return { error, user: null };
    }

    if (data.user) {
      try {
        await supabase
          .from("profiles")
          .insert({
            id: data.user.id,
            full_name: name,
            email: data.user.email,
          });
      } catch (profileErr) {
        console.error("Profile insert error:", profileErr);
      }
    }

    setLoading(false);
    return { user: data.user, error: null };
  }, []);

  const signIn = useCallback(async (email, password) => {
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    return { user: data?.user ?? null, error };
  }, []);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut().catch(() => {});
    localStorage.removeItem("bb_user");
    setUser(null);
    setLoading(false);
  }, []);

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