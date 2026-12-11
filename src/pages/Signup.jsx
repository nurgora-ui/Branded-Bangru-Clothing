import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "../components/Button";
import { useAuth } from "../context/AuthContext";
import { Mail, Lock, User } from "lucide-react";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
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

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-50">
      <div className="max-w-md w-full bg-white rounded-3xl border border-gray-200 p-10 shadow-sm">
        <div className="text-center mb-10">
          <span className="text-xl font-bold tracking-tight">Branded Bangru Clothing</span>
          <h2 className="text-3xl font-bold text-black mt-4">Create account</h2>
          <p className="text-gray-600 text-sm mt-2">Join our community</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && <div className="p-4 rounded-xl border border-red-200 bg-red-50 text-red-700 text-sm">{error}</div>}
          <div className="space-y-4">
            <label className="block text-sm font-bold text-black">Full name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-12 pr-5 py-4 border border-gray-200 rounded-xl focus:border-black focus:ring-2 focus:ring-black outline-none text-lg"
              />
            </div>
          </div>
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
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-5 py-4 border border-gray-200 rounded-xl focus:border-black focus:ring-2 focus:ring-black outline-none text-lg"
              />
            </div>
            <p className="text-xs text-gray-500">Minimum 6 characters</p>
          </div>
          <Button type="submit" disabled={loading} className="w-full py-5 text-lg">
            {loading ? "Creating account..." : "Create account"}
          </Button>
        </form>
        <p className="mt-10 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="font-bold text-black hover:underline transition-colors">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
