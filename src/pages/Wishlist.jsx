import { Link, useNavigate } from "react-router-dom";
import { Heart, ChevronLeft } from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import { Button } from "../components/Button";
import { useWishlist } from "../context/WishlistContext";
import { products } from "../data/products";
import { formatPrice } from "../utils/formatCurrency";

export default function Wishlist() {
  const navigate = useNavigate();
  const { ids, toggle } = useWishlist();

  const wishlistItems = products.filter((p) => ids.includes(p.id));

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 py-24 text-center">
        <div className="w-20 h-20 rounded-full bg-ivory flex items-center justify-center mb-8">
          <Heart className="w-10 h-10 text-charcoal/50" />
        </div>
        <h2 className="text-3xl font-bold text-charcoal mb-2 tracking-tight">Your wishlist is empty</h2>
        <p className="text-charcoal/80 mb-10 max-w-sm mx-auto">No items saved yet. Start saving your favorites.</p>
        <Button asChild as={Link} to="/shop" className="px-12 py-4 text-lg">
          Start shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-12">
      <nav className="max-w-7xl mx-auto mb-12 flex items-center gap-2 text-sm text-charcoal/80">
        <ChevronLeft className="w-4 h-4 cursor-pointer hover:text-charcoal" onClick={() => navigate(-1)} />
        <span className="text-charcoal">Wishlist</span>
      </nav>

      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-charcoal mb-2 tracking-tight text-center">Saved Items ({wishlistItems.length})</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
          {wishlistItems.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
