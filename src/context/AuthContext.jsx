import { createContext, useContext, useState } from "react";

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

  const signOut = async () => {
    localStorage.removeItem("bb_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
