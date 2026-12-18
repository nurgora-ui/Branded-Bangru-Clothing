import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "../components/Button";
import { GoogleButton } from "../components/GoogleButton";
import { useAuth } from "../context/AuthContext";
import { Mail, Lock, User } from "lucide-react";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const { signUp, signInWithGoogle, handleGoogleReturn } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { error: err } = await signUp(email, password, name);
    setLoading(false);
    if (err) {
      setError(err.message || "Signup failed");
    } else {
      navigate("/login");
    }
  };

  const handleGoogleSignIn = async () => {
    setError("");
    setGoogleLoading(true);
    const { error: err } = await signInWithGoogle();
    if (err) {
      setGoogleLoading(false);
      setError(err.message || "Google sign-in failed.");
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const startedAt = Number(sessionStorage.getItem("bb_google_return_at") || 0);
    const freshReturn = startedAt > 0 && Date.now() - startedAt < 120000;
    if (!freshReturn && !params.has("error")) return;
    if (params.has("error")) {
      sessionStorage.removeItem("bb_google_return_at");
      setError(decodeURIComponent(params.get("error_description") || params.get("error") || "Google sign-in failed."));
      return;
    }
    if (!freshReturn) {
      sessionStorage.removeItem("bb_google_return_at");
      return;
    }
    let active = true;
    (async () => {
      try {
        const ok = await handleGoogleReturn();
        if (!active) return;
        sessionStorage.removeItem("bb_google_return_at");
        if (ok) navigate("/");
        else setError("Google sign-in was cancelled or could not be completed. Please try again.");
      } catch (e) {
        if (active) {
          sessionStorage.removeItem("bb_google_return_at");
          setError(e.message || "Google sign-in failed.");
        }
      }
    })();
    return () => {
      active = false;
    };
  }, [handleGoogleReturn, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-ivory">
      <div className="max-w-md w-full bg-white rounded-3xl border border-stone p-10 shadow-sm">
        <div className="text-center mb-10">
          <span className="text-xl font-bold tracking-tight">Branded Bangru Clothing</span>
          <h2 className="text-3xl font-bold text-charcoal mt-4">Create account</h2>
          <p className="text-charcoal/80 text-sm mt-2">Join our community</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && <div className="p-4 rounded-xl border border-taupe/20 bg-taupe/10 text-taupe text-sm">{error}</div>}
          <div className="space-y-4">
            <label className="block text-sm font-bold text-charcoal">Full name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-charcoal/50" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-12 pr-5 py-4 border border-stone rounded-xl focus:border-charcoal focus:ring-2 focus:ring-charcoal outline-none text-lg"
              />
            </div>
          </div>
          <div className="space-y-4">
            <label className="block text-sm font-bold text-charcoal">Email address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-charcoal/50" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-5 py-4 border border-stone rounded-xl focus:border-charcoal focus:ring-2 focus:ring-charcoal outline-none text-lg"
              />
            </div>
          </div>
          <div className="space-y-4">
            <label className="block text-sm font-bold text-charcoal">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-charcoal/50" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-5 py-4 border border-stone rounded-xl focus:border-charcoal focus:ring-2 focus:ring-charcoal outline-none text-lg"
              />
            </div>
            <p className="text-xs text-charcoal/50">Minimum 6 characters</p>
          </div>
          <Button type="submit" disabled={loading} className="w-full py-5 text-lg">
            {loading ? "Creating account..." : "Create account"}
          </Button>
        </form>
        <div className="mt-6">
          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-stone" />
            <span className="text-xs font-bold uppercase tracking-wider text-charcoal/50">OR</span>
            <div className="h-px flex-1 bg-stone" />
          </div>
          <div className="mt-4">
            <GoogleButton onClick={handleGoogleSignIn} loading={googleLoading} />
          </div>
        </div>
        <p className="mt-10 text-center text-sm text-charcoal/80">
          Already have an account?{" "}
          <Link to="/login" className="font-bold text-charcoal hover:underline transition-colors">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
