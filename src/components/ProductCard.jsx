import { Heart, ShoppingBag } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { cn } from "../lib/utils";
import { formatPrice } from "../utils/formatCurrency";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const categoryColor = (cat) => {
  const map = { "t-shirts": "bg-gray-100", shirts: "bg-gray-200", hoodies: "bg-gray-300", jeans: "bg-gray-100", joggers: "bg-gray-200", pants: "bg-gray-300", jackets: "bg-gray-100", shorts: "bg-gray-200", accessories: "bg-gray-300" };
  return map[cat] || "bg-gray-100";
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
      className="group relative border border-gray-100 rounded-2xl bg-white overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-black/20"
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
        {isNew && <span className="absolute top-4 left-4 bg-black text-white text-[10px] font-bold px-2.5 py-1 uppercase tracking-wider">New</span>}
        {isBest && <span className="absolute top-4 left-14 bg-black text-white text-[10px] font-bold px-2.5 py-1 uppercase tracking-wider">Best Seller</span>}
        {onSale && <span className="absolute top-4 right-4 bg-red-600 text-white text-[10px] font-bold px-2.5 py-1 uppercase tracking-wider">Sale</span>}
        <button onClick={(e) => { e.stopPropagation(); toggle(product.id); }} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center hover:bg-white transition-all shadow-sm">
          <Heart className="w-5 h-5 fill-current" fill={isInWishlist(product.id) ? "black" : "gray-600"} />
        </button>
      </div>
      <div className="p-6">
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-sm font-medium text-black">{product.name}</span>
          {onSale && <span className="text-xs font-bold text-red-600 line-through">{formatPrice(product.price)}</span>}
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-base font-bold text-black">{formatPrice(product.discount_price ?? product.price)}</span>
          {onSale && <span className="text-xs font-bold text-red-600">-₹{product.price - product.discount_price}</span>}
        </div>
        <p className="text-xs text-gray-500 mt-3">{product.sizes?.join(" · ") || "Sizes: S, M, L"}</p>
      </div>
      <footer className="p-6 border-t border-gray-50 flex items-center justify-between bg-gray-50">
        <button onClick={handleAdd} className="text-xs font-bold text-black uppercase tracking-wider hover:text-gray-700 flex items-center gap-2">
          Add to bag <ShoppingBag className="w-3.5 h-3.5" />
        </button>
      </footer>
    </article>
  );
}
