import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/Button";
import { Trash2, ChevronLeft } from "lucide-react";
import { formatPrice } from "../utils/formatCurrency";

export default function Cart() {
  const { items, subtotal, itemCount, removeFromCart, updateQuantity, clearCart } = useCart();
  const navigate = useNavigate();

  if (itemCount === 0) {
    return (
      <div className="min-h-[calc(100vh-81px)] md:min-h-[calc(100vh-109px)] flex flex-col items-center justify-center px-4 py-24 text-center">
        <div className="w-20 h-20 rounded-full bg-ivory flex items-center justify-center mb-8">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-10 h-10 text-charcoal/50" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-charcoal mb-4">Your bag is empty</h2>
        <p className="text-charcoal/80 mb-10 max-w-sm mx-auto">Looks like you haven't added anything yet.</p>
        <Button asChild as={Link} to="/shop" className="px-12 py-4 text-lg">
          Start shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-12 overflow-x-hidden">
      <nav className="max-w-7xl mx-auto mb-12 flex items-center gap-2 text-sm text-charcoal/80">
        <ChevronLeft className="w-4 h-4 cursor-pointer hover:text-charcoal" onClick={() => navigate(-1)} />
        <span className="text-charcoal">Shopping Bag</span>
      </nav>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-12">
        <div className="lg:col-span-3 space-y-8">
          <div className="text-center mb-2">
            <h2 className="text-3xl font-bold text-charcoal mb-2 tracking-tight">Shopping Bag ({itemCount})</h2>
            <button onClick={clearCart} className="text-sm text-taupe hover:underline transition-colors">Clear bag</button>
          </div>
          <div className="space-y-6">
            {items.map((item) => (
              <div key={`${item.id}-${item.size}-${item.color}`} className="flex gap-4 sm:gap-6 items-start border-b border-stone pb-6">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl border border-stone bg-ivory flex items-center justify-center text-xs font-medium shrink-0">
                  {item.name.slice(0, 1)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline gap-2 mb-2">
                    <h3 className="font-medium text-charcoal text-sm break-words min-w-0">{item.name}</h3>
                    <span className="font-bold text-charcoal shrink-0">{formatPrice(item.price)}</span>
                  </div>
                  <p className="text-xs text-charcoal/80 mb-4">Size: {item.size} &bull; Colour: {item.color}</p>
                  <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
                    <button
                      onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)}
                      className="w-8 h-8 sm:w-10 sm:h-10 border border-stone rounded-xl flex items-center justify-center text-sm font-bold hover:bg-taupe/10 transition-colors shrink-0"
                    >
                      −
                    </button>
                    <span className="w-8 sm:w-10 text-center text-sm font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)}
                      className="w-8 h-8 sm:w-10 sm:h-10 border border-stone rounded-xl flex items-center justify-center text-sm font-bold hover:bg-taupe/10 transition-colors shrink-0"
                    >
                      +
                    </button>
                  </div>
                </div>
                <button onClick={() => removeFromCart(item.id, item.size, item.color)} className="text-charcoal/50 hover:text-charcoal transition-colors shrink-0">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-1 space-y-8">
          <div className="p-6 sm:p-8 rounded-2xl border border-stone bg-white sticky top-24 overflow-hidden">
            <div className="space-y-6 mb-10">
              <div className="flex justify-between text-sm gap-2">
                <span className="text-charcoal/80 min-w-0">Subtotal ({itemCount} item{itemCount !== 1 ? "s" : ""})</span>
                <span className="font-bold text-charcoal shrink-0">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm gap-2">
                <span className="text-charcoal/80 shrink-0">Shipping</span>
                <span className="font-bold text-charcoal text-right">Calculated at checkout</span>
              </div>
            </div>
            <div className="space-y-4">
              <label className="block text-sm font-bold text-charcoal">Discount code</label>
              <div className="flex gap-3">
                <input type="text" placeholder="Enter code" className="flex-1 min-w-0 px-4 py-3 border border-stone rounded-xl focus:border-charcoal focus:ring-2 focus:ring-charcoal outline-none" />
                <Button variant="outline" size="sm" className="shrink-0">Apply</Button>
              </div>
            </div>
            <div className="border-t border-stone pt-8 space-y-4">
              <div className="flex justify-between text-lg font-bold text-charcoal gap-2">
                <span>Total</span>
                <span className="shrink-0">{formatPrice(subtotal)}</span>
              </div>
              <Button onClick={() => navigate("/checkout")} className="w-full py-5 text-lg whitespace-nowrap">
                Proceed to Checkout
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
