import { useState, useMemo, useEffect } from "react";
import { ProductCard } from "../components/ProductCard";
import { Button } from "../components/Button";
import { X, Filter, SlidersHorizontal } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { products, categories } from "../data/products";
import { formatPrice } from "../utils/formatCurrency";

const sizes = ["S", "M", "L", "XL", "XXL", "28", "30", "32", "34", "36", "38"];
const colors = ["Black", "White", "Navy", "Olive", "Beige", "Charcoal", "Gray", "Light Blue", "Indigo", "Light Wash", "Khaki", "Tan", "Brown", "Dusty Rose", "Oatmeal", "Sky Blue"];

export default function Shop() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [gender, setGender] = useState(searchParams.get("gender") || "");
  const [priceRange, setPriceRange] = useState(searchParams.get("price") || "all");
  const [size, setSize] = useState(searchParams.get("size") || "");
  const [color, setColor] = useState(searchParams.get("color") || "");
  const [sort, setSort] = useState(searchParams.get("sort") || "default");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const categoryParam = searchParams.get("category") || "";
  useEffect(() => {
    setCategory(categoryParam);
  }, [categoryParam]);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (query && !p.name.toLowerCase().includes(query.toLowerCase())) return false;
      if (category && p.category !== category) return false;
      if (gender && p.gender !== gender && p.gender !== "unisex") return false;
      if (size && !p.sizes.includes(size)) return false;
      if (color && !p.colors.includes(color)) return false;
      if (priceRange !== "all") {
        const [min, max] = priceRange.split("-").map(Number);
        const price = p.discount_price ?? p.price;
        if (max && (price < min || price > max)) return false;
        if (!max && price < min) return false;
      }
      return true;
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => (a.discount_price ?? a.price) - (b.discount_price ?? b.price));
    if (sort === "price-desc") list = [...list].sort((a, b) => (b.discount_price ?? b.price) - (a.discount_price ?? a.price));
    if (sort === "new") list = [...list].filter((p) => p.new_arrival);
    if (sort === "bestsellers") list = [...list].filter((p) => p.best_seller);
    return list;
  }, [query, category, gender, priceRange, size, color, sort]);

  const priceTiers = ["all", "0-999", "1000-1999", "2000-2999", "3000-3999", "4000-"];

  const buildParams = () => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (category) params.set("category", category);
    if (gender) params.set("gender", gender);
    if (priceRange !== "all") params.set("price", priceRange);
    if (size) params.set("size", size);
    if (color) params.set("color", color);
    if (sort !== "default") params.set("sort", sort);
    return params.toString();
  };

  return (
    <div className="min-h-screen px-4 py-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8 items-start mb-6">
          <div className="flex-1 lg:w-1/3">
            <div className="relative">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-charcoal/50" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}>
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input
                type="text"
                placeholder="Search products, collections..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-12 pr-6 py-4 border border-stone rounded-xl focus:border-charcoal focus:ring-2 focus:ring-charcoal outline-none text-lg"
              />
            </div>
          </div>
          <div className="flex items-center gap-4 ml-auto lg:ml-0 flex-wrap">
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="flex items-center gap-3 px-6 py-3.5 border border-stone rounded-xl text-sm font-medium text-charcoal hover:bg-charcoal hover:text-white transition-colors"
            >
              <Filter className="w-5 h-5" /> Filters
            </button>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="px-6 py-3.5 border border-stone rounded-xl text-charcoal focus:border-charcoal focus:ring-2 focus:ring-charcoal outline-none bg-white cursor-pointer"
            >
              <option value="default">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="new">New Arrivals</option>
              <option value="bestsellers">Best Sellers</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 mt-0">
          <aside
            className={`
              fixed inset-y-0 left-0 z-40 bg-white border-r border-stone transform transition-transform duration-300
              ${filtersOpen ? "translate-x-0" : "-translate-x-full"}
              lg:relative lg:translate-x-0 lg:w-80 lg:static lg:border-0 lg:border-r lg:border-stone
            `}
          >
          <div className="p-8 lg:p-10 max-h-[90vh] overflow-y-auto">
            <button onClick={() => setFiltersOpen(false)} className="absolute top-6 right-6 p-2 text-charcoal/50 hover:text-charcoal">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-3xl font-bold text-charcoal mb-2 tracking-tight text-center">Filters</h3>

            <div className="mb-10">
              <p className="text-xs font-bold uppercase text-charcoal/50 tracking-wider mb-4">Category</p>
              <div className="space-y-3">
                {categories.map((c) => (
                  <label key={c.slug} className="flex items-center gap-4 cursor-pointer select-none group">
                    <input type="radio" name="category" value={c.slug} checked={category === c.slug} onChange={() => setCategory(c.slug)} className="accent-charcoal w-5 h-5" />
                    <span className="text-sm text-charcoal/70 group-hover:text-charcoal transition-colors capitalize">{c.name}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mb-10">
              <p className="text-xs font-bold uppercase text-charcoal/50 tracking-wider mb-4">Collection</p>
              <div className="space-y-3">
                {[
                  { label: "Men", value: "men" },
                ].map((g) => (
                  <label key={g.value} className="flex items-center gap-4 cursor-pointer select-none group">
                    <input type="radio" name="gender" value={g.value} checked={gender === g.value} onChange={() => setGender(g.value)} className="accent-charcoal w-5 h-5" />
                    <span className="text-sm text-charcoal/70 group-hover:text-charcoal transition-colors capitalize">{g.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mb-10">
              <p className="text-xs font-bold uppercase text-charcoal/50 tracking-wider mb-4">Price (₹)</p>
              <div className="space-y-3">
                {priceTiers.map((tier) => {
                  const label = tier === "all" ? "All" : tier.includes("-") ? `₹${tier.split("-")[0]} - ₹${tier.split("-")[1] || "above"}` : `₹${tier}+`;
                  return (
                    <label key={tier} className="flex items-center gap-4 cursor-pointer select-none group">
                      <input type="radio" name="price" value={tier} checked={priceRange === tier} onChange={() => setPriceRange(tier)} className="accent-charcoal w-5 h-5" />
                      <span className="text-sm text-charcoal/70 group-hover:text-charcoal transition-colors">{label}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="mb-10">
              <p className="text-xs font-bold uppercase text-charcoal/50 tracking-wider mb-4">Size</p>
              <div className="flex flex-wrap gap-3">
                {sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s === size ? "" : s)}
                    className={`w-10 h-10 rounded-xl border text-center flex items-center justify-center text-sm font-medium transition-colors ${size === s ? "bg-charcoal text-white border-charcoal" : "border-stone text-charcoal/70 hover:bg-taupe/10"}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-12">
              <p className="text-xs font-bold uppercase text-charcoal/50 tracking-wider mb-4">Colour</p>
              <div className="flex flex-wrap gap-3">
                {colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(c === color ? "" : c)}
                    className={`w-10 h-10 rounded-xl border text-center flex items-center justify-center text-sm font-medium transition-colors ${color === c ? "bg-charcoal text-white border-charcoal" : "border-stone text-charcoal/70 hover:bg-taupe/10"}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <div className="relative z-10">
          <div className="absolute top-0 right-0 lg:hidden">
            <button onClick={() => setFiltersOpen(!filtersOpen)} className="p-2 text-charcoal/80 hover:text-charcoal">
              {filtersOpen ? <X className="w-5 h-5" /> : <SlidersHorizontal className="w-5 h-5" />}
            </button>
          </div>

          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-charcoal/80">
              {filtered.length} result{filtered.length !== 1 ? "s" : ""} found
            </p>
            <Button variant="outline" size="sm" onClick={() => setQuery("")}>Clear filters</Button>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <div className="w-16 h-16 rounded-full bg-ivory flex items-center justify-center mx-auto mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8 text-charcoal/50" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}>
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </div>
              <h3 className="text-lg font-bold text-charcoal mb-2">No products found</h3>
              <p className="text-charcoal/80 mb-8">Try adjusting your filters or search terms.</p>
              <Button asChild as={Link} to="/shop">Reset all filters</Button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} imageFit={p.id === "p12" ? "cover" : undefined} />
              ))}
            </div>
          )}
        </div>
        </div>
      </div>
    </div>
  );
}
