import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { Button } from "../components/Button";
import { X, Mail, Star, ShoppingBag, ChevronLeft } from "lucide-react";
import { getProductById, products } from "../data/products";
import { formatPrice } from "../utils/formatCurrency";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const genderLabel = { men: "Men", women: "Women", unisex: "Unisex" };

const categoryColor = (cat) => {
  const map = { "t-shirts": "bg-gray-100", shirts: "bg-gray-200", hoodies: "bg-gray-300", jeans: "bg-gray-100", joggers: "bg-gray-200", pants: "bg-gray-300", jackets: "bg-gray-100", shorts: "bg-gray-200", accessories: "bg-gray-300" };
  return map[cat] || "bg-gray-100";
};

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);
  const { addToCart } = useCart();
  const { toggle, isInWishlist } = useWishlist();

  const [selectedColor, setSelectedColor] = useState(product ? (product.colors[0] || "Black") : "Black");
  const [selectedSize, setSelectedSize] = useState(product ? (product.sizes[0] || "M") : "M");
  const [quantity, setQuantity] = useState(1);
  const [zoomed, setZoomed] = useState(false);

  if (!product) return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-50">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-black mb-2 tracking-tight">Product not found</h2>
        <Button asChild><Link to="/shop">Back to shop</Link></Button>
      </div>
    </div>
  );

  const isInStock = product.stock > 0;
  const onSale = product.discount_price != null && product.discount_price < product.price;
  const salePrice = onSale ? product.discount_price : product.price;
  const related = products.filter((p) => p.id !== product.id && (p.category === product.category || p.gender === product.gender)).slice(0, 4);

  const handleAdd = () => {
    addToCart({ ...product, selectedSize, selectedColor, quantity });
    navigate("/cart");
  };

  return (
    <div className="min-h-screen bg-white px-4 py-12">
      <nav className="max-w-7xl mx-auto mb-12 flex items-center gap-2 text-sm text-gray-600">
        <ChevronLeft className="w-4 h-4 cursor-pointer hover:text-black" onClick={() => navigate(-1)} />
        <Link to="/shop" className="hover:text-black">Shop</Link>
        <span className="mx-1 text-gray-300">/</span>
        <span className="text-black">{product.name}</span>
      </nav>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6">
          <div className={`relative aspect-square rounded-3xl overflow-hidden border border-gray-100 group cursor-pointer ${categoryColor(product.category)} flex items-center justify-center`}>
            {product.image && (
              <img
                src={product.image}
                alt={product.name}
                className={`w-full h-full object-${product.imageFit || 'contain'} object-center opacity-90 group-hover:opacity-100 transition-opacity duration-300`}
              />
            )}
            <button onClick={() => setZoomed(true)} className="absolute right-6 top-6 z-10 p-3 bg-white/90 rounded-full hover:bg-white transition-colors shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6 text-black">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </button>
            <div className="absolute bottom-6 left-6 z-10 flex gap-3">
              {product.colors.map((c, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedColor(c)}
                  className={`w-10 h-10 rounded-full border-2 ${selectedColor === c ? "border-black ring-2 ring-black" : "border-transparent border-gray-200"} hover:border-black transition-colors`}
                >
                  <span className="sr-only">{c}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">{product.category}</span>
              <h1 className="text-4xl font-bold text-black leading-tight mb-4">{product.name}</h1>
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-3xl font-bold text-black">{formatPrice(salePrice)}</span>
                {onSale && <span className="text-xl font-bold text-red-600 line-through">{formatPrice(product.price)}</span>}
                <span className="text-xs font-bold text-green-700 bg-green-50 px-3 py-1 rounded-full">Save ₹{onSale ? product.price - product.discount_price : 0}</span>
              </div>
              <div className="flex items-center gap-3 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? "fill-yellow-500 text-yellow-500" : "text-gray-300"}`} />
                ))}
                <span className="text-sm text-gray-600 ml-2">({product.reviews_count})</span>
              </div>
            </div>
            <button
              onClick={() => toggle(product.id)}
              className="w-12 h-12 rounded-full border border-gray-200 hover:bg-black hover:text-white transition-colors flex items-center justify-center"
            >
              <Star className={`w-6 h-6 fill-current ${isInWishlist(product.id) ? "text-yellow-500" : "text-gray-600"}`} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-bold uppercase text-gray-400 tracking-wider mb-3">Colour</p>
              <div className="flex gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`w-10 h-10 rounded-full border-2 ${selectedColor === c ? "ring-2 ring-black" : "border-transparent border-gray-200"} hover:border-black transition-colors`}
                  >
                    <span className="sr-only">{c}</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase text-gray-400 tracking-wider mb-3">Size</p>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`w-12 h-12 rounded-xl border text-center flex items-center justify-center text-sm font-medium transition-colors ${selectedSize === s ? "bg-black text-white border-black" : "border-gray-200 text-gray-700 hover:bg-gray-50"}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100">
            <p className="text-xs font-bold uppercase text-gray-400 tracking-wider mb-3">Quantity</p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-12 h-12 border border-gray-200 rounded-xl flex items-center justify-center text-sm font-bold hover:bg-gray-50 transition-colors"
              >
                −
              </button>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-16 h-12 text-center border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-black outline-none"
              />
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-12 h-12 border border-gray-200 rounded-xl flex items-center justify-center text-sm font-bold hover:bg-gray-50 transition-colors"
              >
                +
              </button>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100">
            {!isInStock ? (
              <p className="text-red-600 font-semibold text-sm">Out of stock</p>
            ) : (
              <div className="flex flex-col sm:flex-row gap-4">
                <Button onClick={handleAdd} className="flex-1 py-5 text-lg">Add to Bag</Button>
                <Button variant="outline" onClick={handleAdd} className="flex-1 py-5 text-lg">Buy Now</Button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-gray-100 pt-8">
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase text-gray-400 tracking-wider">Delivery</h3>
              <p className="text-sm text-gray-700">{product.delivery}</p>
            </div>
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase text-gray-400 tracking-wider">Size Guide</h3>
              <Button variant="ghost" size="sm" className="w-full text-left">View size chart</Button>
            </div>
          </div>

          <TabsContent product={product} />
          <RelatedProducts related={related} />
        </div>
      </div>
    </div>
  );
}

function TabsContent({ product }) {
  const [tab, setTab] = useState("description");
  const tabs = [
    { key: "description", label: "Description" },
    { key: "fabric", label: "Fabric Details" },
    { key: "care", label: "Care Instructions" },
    { key: "reviews", label: "Reviews" },
  ];
  return (
    <div className="mt-16 border-t border-gray-100 pt-10">
      <div className="flex flex-wrap gap-10 mb-10 border-b border-gray-100 pb-4">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`pb-2 border-b-2 font-medium text-sm ${tab === t.key ? "border-black text-black" : "border-transparent text-gray-600 hover:text-black"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="prose-sm text-gray-700 leading-relaxed space-y-6 max-w-none">
        {tab === "description" && <p className="text-lg">{product.description}</p>}
        {tab === "fabric" && (
          <>
            <p className="text-lg"><strong>Fabric:</strong> {product.fabric}</p>
            <p className="text-lg">Premium quality materials chosen for comfort and durability.</p>
          </>
        )}
        {tab === "care" && <p className="text-lg">{product.care}</p>}
        {tab === "reviews" && (
          <div className="space-y-6">
            <p className="text-lg font-bold text-black">Customer Reviews</p>
            <div className="space-y-6">
              {[1, 2].map((i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0"></div>
                  <div className="flex-1">
                    <div className="flex text-yellow-500 text-xs mb-2">★★★★☆</div>
                    <p className="text-sm text-gray-700">Great quality and fit. Would recommend.</p>
                    <p className="text-xs text-gray-500 mt-1">Verified Buyer &bull; {i === 1 ? "2 weeks ago" : "1 month ago"}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function RelatedProducts({ related }) {
  return (
    <div className="mt-20 border-t border-gray-100 pt-16">
      <h3 className="text-3xl font-bold text-black mb-10 tracking-tight text-center">You may also like</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
        {related.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
