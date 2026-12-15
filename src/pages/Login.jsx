import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "../components/Button";
import { useAuth } from "../context/AuthContext";
import { Mail, Lock, User } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { error: err, user } = await signIn(email, password);
    setLoading(false);
    if (err) setError(err.message || "Login failed");
    else if (user) navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-ivory">
      <div className="max-w-md w-full bg-white rounded-3xl border border-stone p-8 shadow-sm">
        <div className="text-center mb-6">
          <span className="text-xl font-bold tracking-tight">Branded Bangru Clothing</span>
          <h2 className="text-3xl font-bold text-charcoal mt-2">Welcome back</h2>
          <p className="text-charcoal/80 text-sm mt-2">Sign in to your account</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="p-4 rounded-xl border border-taupe/20 bg-taupe/10 text-taupe text-sm">{error}</div>}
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-5 py-4 border border-stone rounded-xl focus:border-charcoal focus:ring-2 focus:ring-charcoal outline-none text-lg"
              />
            </div>
          </div>
          <Button type="submit" disabled={loading} className="w-full py-5 text-lg">
            {loading ? "Signing in..." : "Sign in"}
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-charcoal/80">
          Don't have an account?{" "}
          <Link to="/signup" className="font-bold text-charcoal hover:underline transition-colors">Create account</Link>
        </p>
      </div>
    </div>
  );
}
