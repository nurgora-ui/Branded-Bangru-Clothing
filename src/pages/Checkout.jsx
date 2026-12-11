import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "../components/Button";
import { formatPrice } from "../utils/formatCurrency";
import { Mail, Phone, MapPin, ChevronLeft } from "lucide-react";

const CART_KEY = "bb_cart";

export default function Checkout() {
  const navigate = useNavigate();
  const [step, setStep] = useState("details");
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", city: "", pincode: "" });
  const [agree, setAgree] = useState(false);

  const saved = localStorage.getItem(CART_KEY);
  const cart = saved ? JSON.parse(saved) : { items: [], subtotal: 0, itemCount: 0 };

  const handleSubmit = (e) => {
    e.preventDefault();
    const order = {
      id: "ORD-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
      createdAt: new Date().toISOString(),
      customer: form,
      items: cart.items,
      subtotal: cart.subtotal,
      status: "pending",
      paymentStatus: "pending",
    };
    localStorage.setItem("bb_last_order", JSON.stringify(order));
    localStorage.removeItem(CART_KEY);
    setStep("confirm");
  };

  if (step === "confirm") {
    const order = JSON.parse(localStorage.getItem("bb_last_order") || "null");
    return (
      <div className="min-h-screen px-4 py-24">
        <nav className="max-w-7xl mx-auto mb-12 flex items-center gap-2 text-sm text-gray-600">
          <ChevronLeft className="w-4 h-4 cursor-pointer hover:text-black" onClick={() => navigate("/cart")} />
          <span className="text-black">Checkout</span>
        </nav>
        <div className="max-w-2xl mx-auto text-center py-20">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-8">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-10 h-10 text-green-600">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-black mb-4">Order received</h2>
          <p className="text-gray-600 mb-10">Thank you for your order. Your order <span className="font-bold">{order?.id}</span> has been placed and is pending confirmation.</p>
          <p className="text-sm text-gray-500 mb-16">No payment was processed — this is a frontend demo. Connect a payment provider to complete transactions.</p>
          <Button asChild as={Link} to="/" className="px-12 py-4 text-lg">Continue shopping</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-12">
      <nav className="max-w-7xl mx-auto mb-12 flex items-center gap-2 text-sm text-gray-600">
        <ChevronLeft className="w-4 h-4 cursor-pointer hover:text-black" onClick={() => navigate("/cart")} />
        <span className="text-black">Checkout</span>
      </nav>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
        <main className="lg:col-span-2 space-y-10">
          <h2 className="text-3xl font-bold text-black mb-4 tracking-tight text-center">
            {step === "details" ? "Customer details" : "Shipping address"}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="block text-sm font-bold text-black">Full name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-5 py-4 border border-gray-200 rounded-xl focus:border-black focus:ring-2 focus:ring-black outline-none text-lg"
                />
              </div>
              <div className="space-y-4">
                <label className="block text-sm font-bold text-black">Email address</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-5 py-4 border border-gray-200 rounded-xl focus:border-black focus:ring-2 focus:ring-black outline-none text-lg"
                />
              </div>
              <div className="space-y-4">
                <label className="block text-sm font-bold text-black">Phone</label>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-5 py-4 border border-gray-200 rounded-xl focus:border-black focus:ring-2 focus:ring-black outline-none text-lg"
                />
              </div>
              <div className="space-y-4">
                <label className="block text-sm font-bold text-black">Address</label>
                <input
                  required
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full px-5 py-4 border border-gray-200 rounded-xl focus:border-black focus:ring-2 focus:ring-black outline-none text-lg"
                />
              </div>
              <div className="space-y-4 md:col-span-2">
                <label className="block text-sm font-bold text-black">City / Pincode</label>
                <div className="flex gap-4">
                  <input
                    required
                    placeholder="City"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="flex-1 px-5 py-4 border border-gray-200 rounded-xl focus:border-black focus:ring-2 focus:ring-black outline-none text-lg"
                  />
                  <input
                    required
                    placeholder="Pincode"
                    value={form.pincode}
                    onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                    className="w-64 px-5 py-4 border border-gray-200 rounded-xl focus:border-black focus:ring-2 focus:ring-black outline-none text-lg"
                  />
                </div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <input
                id="terms"
                type="checkbox"
                checked={agree}
                onChange={() => setAgree(!agree)}
                className="mt-0.5 accent-black w-5 h-5"
              />
              <label htmlFor="terms" className="text-sm text-gray-700 leading-relaxed">
                I agree to the terms and conditions and privacy policy.
              </label>
            </div>
            <Button type="submit" disabled={!agree} className="w-full py-5 text-lg">
              Continue to payment
            </Button>
          </form>
        </main>

        <aside className="lg:col-span-1 space-y-8">
          <div className="p-8 rounded-2xl border border-gray-200 bg-white sticky top-24">
            <h3 className="text-xs font-bold uppercase text-gray-400 tracking-wider mb-8">Order Summary</h3>
            <div className="space-y-6 mb-10">
              {cart.items.map((item) => (
                <div key={`${item.id}-${item.size}-${item.color}`} className="flex justify-between items-start text-sm">
                  <div>
                    <p className="font-medium text-black">{item.name}</p>
                    <p className="text-xs text-gray-600">Size {item.size} &bull; {item.color} &bull; Qty {item.quantity}</p>
                  </div>
                  <span className="font-bold text-black">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-200 pt-8 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-bold text-black">{formatPrice(cart.subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Shipping</span>
                <span className="font-bold text-black">Calculated at checkout</span>
              </div>
              <div className="flex justify-between text-xl font-bold text-black pt-4 border-t border-gray-100">
                <span>Total</span>
                <span>{formatPrice(cart.subtotal)}</span>
              </div>
            </div>
            <div className="mt-8 p-6 rounded-xl border border-gray-200 text-sm space-y-4">
              <p className="font-bold text-black">Payment methods</p>
              <p className="text-gray-600">UPI, Credit/Debit Card, Net Banking, Cash on Delivery</p>
              <p className="text-xs text-gray-500">Configure your payment provider keys in .env to enable live payments.</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
