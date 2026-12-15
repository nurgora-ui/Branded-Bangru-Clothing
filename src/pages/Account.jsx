import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/Button";
import { ChevronLeft, User, Mail, Phone, Clock, CreditCard } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Account() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <div className="min-h-screen px-4 py-12">
      <nav className="max-w-7xl mx-auto mb-12 flex items-center gap-2 text-sm text-charcoal/80">
        <ChevronLeft className="w-4 h-4 cursor-pointer hover:text-charcoal" onClick={() => navigate("/")} />
        <span className="text-charcoal">Account</span>
      </nav>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        <aside className="lg:col-span-3 space-y-6">
          <div className="p-8 rounded-2xl border border-stone bg-white text-center">
            <div className="w-16 h-16 rounded-full bg-charcoal text-white flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl font-bold">{user.name?.[0] || user.email?.[0]}</span>
            </div>
            <h3 className="text-lg font-bold text-charcoal mb-2">{user.name || "Customer"}</h3>
            <p className="text-sm text-charcoal/80 mb-6">{user.email}</p>
            <Button variant="outline" onClick={() => signOut().then(() => navigate("/login"))} className="w-full py-4">
              Sign out
            </Button>
          </div>
        </aside>

        <main className="lg:col-span-9 space-y-8">
          <div className="p-8 rounded-2xl border border-stone bg-white">
            <h2 className="text-3xl font-bold text-charcoal mb-2 tracking-tight text-center">Account Settings</h2>
            <div className="space-y-6">
              <div className="flex items-center justify-between p-6 rounded-xl border border-stone bg-ivory">
                <div>
                  <p className="text-sm font-medium text-charcoal">Email</p>
                  <p className="text-sm text-charcoal/80">{user.email}</p>
                </div>
                <Link to="/login" className="text-sm font-semibold text-charcoal hover:text-charcoal/80 transition-colors">Edit</Link>
              </div>
              <div className="flex items-center justify-between p-6 rounded-xl border border-stone bg-ivory">
                <div>
                  <p className="text-sm font-medium text-charcoal">Name</p>
                  <p className="text-sm text-charcoal/80">{user.name || "Not set"}</p>
                </div>
                <Link to="/login" className="text-sm font-semibold text-charcoal hover:text-charcoal/80 transition-colors">Edit</Link>
              </div>
              <div className="flex items-center justify-between p-6 rounded-xl border border-stone bg-ivory">
                <div>
                  <p className="text-sm font-medium text-charcoal">Password</p>
                  <p className="text-sm text-charcoal/80">••••••••</p>
                </div>
                <Link to="/login" className="text-sm font-semibold text-charcoal hover:text-charcoal/80 transition-colors">Change</Link>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-2xl border border-stone bg-white">
            <h2 className="text-3xl font-bold text-charcoal mb-2 tracking-tight text-center">Order History</h2>
            <div className="rounded-xl border border-stone overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-ivory">
                  <tr>
                    <th className="px-6 py-4 font-bold text-charcoal/50 uppercase">Order #</th>
                    <th className="px-6 py-4 font-bold text-charcoal/50 uppercase">Date</th>
                    <th className="px-6 py-4 font-bold text-charcoal/50 uppercase">Total</th>
                    <th className="px-6 py-4 font-bold text-charcoal/50 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-stone">
                    <td className="px-6 py-4 text-charcoal">ORD-A1B2C3</td>
                    <td className="px-6 py-4 text-charcoal/80">Dec 1, 2024</td>
                    <td className="px-6 py-4 font-medium text-charcoal">₹2,798.00</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 rounded-full bg-taupe/10 text-taupe text-xs font-medium">Delivered</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
