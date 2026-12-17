import { Heart, ShoppingBag } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { cn } from "../lib/utils";
import { formatPrice } from "../utils/formatCurrency";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const categoryColor = (cat) => {
  const map = { "t-shirts": "bg-ivory", shirts: "bg-stone", hoodies: "bg-stone", jeans: "bg-ivory", joggers: "bg-stone", pants: "bg-stone", jackets: "bg-ivory", shorts: "bg-stone", accessories: "bg-stone" };
  return map[cat] || "bg-ivory";
};

export function ProductCard({ product, imageFit }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggle, isInWishlist } = useWishlist();

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart({ ...product, selectedSize: product.sizes?.[0] || "M", selectedColor: product.colors?.[0] || "Black", quantity: 1 });
  };

  const isNew = product.new_arrival;
  const isBest = product.best_seller;
  const onSale = product.discount_price != null && product.discount_price < product.price;

  return (
    <article
      className="group relative border border-stone rounded-2xl bg-white overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-charcoal/20"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <div className={`relative h-80 overflow-hidden ${categoryColor(product.category)}`}>
        {product.image && (
          <img
            src={product.image}
            alt={product.name}
            className={`w-full h-full object-${imageFit || product.imageFit || 'contain'} object-center opacity-90 group-hover:opacity-100 transition-opacity duration-300`}
          />
        )}
        {isNew && <span className="absolute top-4 left-4 bg-charcoal text-white text-[10px] font-bold px-2.5 py-1 uppercase tracking-wider">New</span>}
        {isBest && <span className="absolute top-4 left-14 bg-charcoal text-white text-[10px] font-bold px-2.5 py-1 uppercase tracking-wider">Best Seller</span>}
        {onSale && <span className="absolute top-4 right-4 bg-taupe text-white text-[10px] font-bold px-2.5 py-1 uppercase tracking-wider">Sale</span>}
        <button onClick={(e) => { e.stopPropagation(); toggle(product.id); }} className="group/heart absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center hover:bg-white transition-all shadow-sm">
          <Heart className="w-5 h-5 group-hover/heart:fill-charcoal transition-colors" fill={isInWishlist(product.id) ? "#20211F" : "none"} stroke="#20211F" />
        </button>
      </div>
      <div className="p-6">
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-sm font-medium text-charcoal">{product.name}</span>
          {onSale && <span className="text-xs font-bold text-taupe line-through">{formatPrice(product.price)}</span>}
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-base font-bold text-charcoal">{formatPrice(product.discount_price ?? product.price)}</span>
          {onSale && <span className="text-xs font-bold text-taupe">-₹{product.price - product.discount_price}</span>}
        </div>
        <p className="text-xs text-charcoal/50 mt-3">{product.sizes?.join(" · ") || "Sizes: S, M, L"}</p>
      </div>
      <footer className="p-6 border-t border-stone flex items-center justify-between bg-ivory">
        <button onClick={handleAdd} className="text-xs font-bold text-charcoal uppercase tracking-wider hover:text-charcoal/80 flex items-center gap-2">
          Add to bag <ShoppingBag className="w-3.5 h-3.5" />
        </button>
      </footer>
    </article>
  );
}
