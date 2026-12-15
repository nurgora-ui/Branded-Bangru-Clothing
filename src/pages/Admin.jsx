import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/Button";
import { SectionHeader } from "../components/SectionHeader";
import { useAuth } from "../context/AuthContext";
import { Plus, Users, ShoppingBag, TrendingUp, CreditCard, Settings } from "lucide-react";

const ADMIN_EMAIL = "admin@brandeddangru.com";

export default function Admin() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState("dashboard");
  const [products, setProducts] = useState([
    { id: 1, name: "Classic Cotton T-Shirt", price: 1499, stock: 42, category: "t-shirts" },
    { id: 2, name: "Oxford Button-Down Shirt", price: 2299, stock: 28, category: "shirts" },
    { id: 3, name: "Heavyweight Hoodie", price: 2799, stock: 35, category: "hoodies" },
  ]);

  if (!user || user.email !== ADMIN_EMAIL) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-ivory">
        <div className="max-w-md w-full bg-white rounded-3xl border border-stone p-10 shadow-sm text-center">
          <h2 className="text-2xl font-bold text-charcoal mb-4">Admin access required</h2>
          <p className="text-charcoal/80 mb-8">Sign in as an administrator to manage the store.</p>
          <Button asChild as={Link} to="/login" className="w-full py-4">Sign in</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory">
      <header className="bg-white border-b border-stone sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xl font-bold tracking-tight">Branded Bangru Clothing</span>
            <span className="text-charcoal/80 font-medium text-sm tracking-wide uppercase">Bangru Admin</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-charcoal/80 hidden sm:block">{user.email}</span>
            <Button variant="ghost" onClick={() => signOut().then(() => navigate("/"))} className="text-sm px-6">Sign out</Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <nav className="flex gap-3 mb-12 border-b border-stone pb-8 overflow-x-auto">
          {[
            { key: "dashboard", label: "Dashboard", icon: <TrendingUp className="w-4 h-4" /> },
            { key: "products", label: "Products", icon: <ShoppingBag className="w-4 h-4" /> },
            { key: "orders", label: "Orders", icon: <CreditCard className="w-4 h-4" /> },
            { key: "customers", label: "Customers", icon: <Users className="w-4 h-4" /> },
            { key: "settings", label: "Settings", icon: <Settings className="w-4 h-4" /> },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl transition-colors ${
                tab === t.key ? "bg-charcoal text-white" : "text-charcoal/80 hover:bg-taupe/10"
              }`}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </nav>

        {tab === "dashboard" && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <StatCard title="Total Products" value={products.length} icon={<ShoppingBag className="w-5 h-5" />} />
            <StatCard title="Total Orders" value="124" icon={<CreditCard className="w-5 h-5" />} />
            <StatCard title="Total Revenue" value="₹4,82,500" icon={<TrendingUp className="w-5 h-5" />} />
            <StatCard title="Customers" value="89" icon={<Users className="w-5 h-5" />} />
          </div>
        )}

        {tab === "products" && (
          <>
            <SectionHeader
              title="Products"
              action={
                <Button onClick={() => alert("Product upload form would open here (Supabase storage integration required).")} className="flex items-center gap-2">
                  <Plus className="w-4 h-4" /> Add Product
                </Button>
              }
            />
            <div className="rounded-2xl border border-stone bg-white overflow-x-auto">
              <table className="w-full text-left">
              <thead className="bg-ivory">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold text-charcoal/50 uppercase">Image</th>
                  <th className="px-6 py-4 text-xs font-bold text-charcoal/50 uppercase">Name</th>
                  <th className="px-6 py-4 text-xs font-bold text-charcoal/50 uppercase">Category</th>
                  <th className="px-6 py-4 text-xs font-bold text-charcoal/50 uppercase text-right">Price</th>
                  <th className="px-6 py-4 text-xs font-bold text-charcoal/50 uppercase text-right">Stock</th>
                  <th className="px-6 py-4 text-xs font-bold text-charcoal/50 uppercase text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="border-b border-stone hover:bg-taupe/10 transition-colors">
                    <td className="px-6 py-4">
                      <div className="w-12 h-12 rounded-lg bg-ivory flex items-center justify-center text-xs font-medium">IMG</div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-charcoal">{p.name}</td>
                    <td className="px-6 py-4 text-sm text-charcoal/80 capitalize">{p.category}</td>
                    <td className="px-6 py-4 text-sm text-right font-medium text-charcoal">{formatPrice(p.price)}</td>
                    <td className="px-6 py-4 text-sm text-right">{p.stock}</td>
                    <td className="px-6 py-4 text-sm text-right">
                      <Button variant="ghost" size="sm" onClick={() => alert(`Edit ${p.name}`)} className="mr-3">Edit</Button>
                      <Button variant="danger" size="sm" onClick={() => setProducts(products.filter((x) => x.id !== p.id))}>Delete</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </>
        )}

        {tab === "orders" && (
          <div>
            <SectionHeader title="Orders" subtitle="Order management integrates with Supabase orders table. Connect backend to view live orders." />
          </div>
        )}
        {tab === "customers" && (
          <div>
            <SectionHeader title="Customers" subtitle="Customer details integrate with Supabase profiles table." />
          </div>
        )}
        {tab === "settings" && (
          <div>
            <SectionHeader title="Settings" subtitle="Configure coupons, shipping, and payment provider keys here." />
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ title, value, icon }) {
  return (
    <div className="p-8 rounded-2xl border border-stone bg-white">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-bold text-charcoal/50">{title}</p>
        <div className="w-10 h-10 rounded-xl bg-ivory flex items-center justify-center text-charcoal/80">{icon}</div>
      </div>
      <p className="text-2xl font-bold text-charcoal">{value}</p>
    </div>
  );
}

function formatPrice(amount) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(amount);
}
