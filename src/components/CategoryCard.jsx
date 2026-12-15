import { Link } from "react-router-dom";

export const categories = [
  { name: "T-Shirts", to: "/shop?category=t-shirts", color: "bg-ivory" },
  { name: "Shirts", to: "/shop?category=shirts", color: "bg-stone" },
  { name: "Hoodies", to: "/shop?category=hoodies", color: "bg-stone" },
  { name: "Jeans", to: "/shop?category=jeans", color: "bg-ivory" },
  { name: "Joggers", to: "/shop?category=joggers", color: "bg-stone" },
  { name: "Jackets", to: "/shop?category=jackets", color: "bg-stone" },
];

export function CategoryCard({ category }) {
  return (
    <Link to={category.to} className="block group overflow-hidden rounded-2xl border border-stone bg-white transition-all duration-300 hover:border-charcoal hover:shadow-xl hover:-translate-y-1">
      <div className={`relative h-64 overflow-hidden ${categoryColor(category.color)} flex items-center justify-center`}>
        <span className="text-charcoal font-semibold text-lg uppercase tracking-wider opacity-80 group-hover:opacity-100 transition-opacity">{category.name}</span>
        <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/5 transition-colors"></div>
      </div>
    </Link>
  );
}

function categoryColor(color) {
  return color;
}
