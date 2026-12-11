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
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-50">
      <div className="max-w-md w-full bg-white rounded-3xl border border-gray-200 p-8 shadow-sm">
        <div className="text-center mb-6">
          <span className="text-xl font-bold tracking-tight">Branded Bangru Clothing</span>
          <h2 className="text-3xl font-bold text-black mt-2">Welcome back</h2>
          <p className="text-gray-600 text-sm mt-2">Sign in to your account</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="p-4 rounded-xl border border-red-200 bg-red-50 text-red-700 text-sm">{error}</div>}
          <div className="space-y-4">
            <label className="block text-sm font-bold text-black">Email address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-5 py-4 border border-gray-200 rounded-xl focus:border-black focus:ring-2 focus:ring-black outline-none text-lg"
              />
            </div>
          </div>
          <div className="space-y-4">
            <label className="block text-sm font-bold text-black">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-5 py-4 border border-gray-200 rounded-xl focus:border-black focus:ring-2 focus:ring-black outline-none text-lg"
              />
            </div>
          </div>
          <Button type="submit" disabled={loading} className="w-full py-5 text-lg">
            {loading ? "Signing in..." : "Sign in"}
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <Link to="/signup" className="font-bold text-black hover:underline transition-colors">Create account</Link>
        </p>
      </div>
    </div>
  );
}
