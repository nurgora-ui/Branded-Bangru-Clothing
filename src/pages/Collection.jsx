import { Link, useNavigate, useParams } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { Button } from "../components/Button";
import { getProductsByGender } from "../data/products";

const genderMap = {
  men: { title: "Men's Collection", subtitle: "Premium essentials for him" },
  women: { title: "Women's Collection", subtitle: "Effortless style for her" },
  unisex: { title: "Unisex Collection", subtitle: "Designed for everyone" },
};

export default function Collection({ gender: propGender }) {
  const navigate = useNavigate();
  const { gender: paramGender } = useParams();
  const gender = propGender || paramGender || "men";
  const info = genderMap[gender] || genderMap.men;
  const list = getProductsByGender(gender);

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-7xl mx-auto">
        <nav className="mb-12 flex items-center gap-2 text-sm text-charcoal/80">
          <Link to="/shop" className="hover:text-charcoal">Shop</Link>
          <span className="mx-1 text-charcoal/50">/</span>
          <span className="text-charcoal">{info.title}</span>
        </nav>

        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-charcoal mb-4 tracking-tight">{info.title}</h1>
          <p className="text-charcoal/80 text-lg">{info.subtitle}</p>
        </div>

        {list.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-charcoal/80 text-lg">No products available in this collection.</p>
            <Button asChild><Link to="/shop" className="px-10 py-3">Browse all products</Link></Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
            {list.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
