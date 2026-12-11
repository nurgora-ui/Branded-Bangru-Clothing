import { Link } from "react-router-dom";

export const categories = [
  { name: "T-Shirts", to: "/shop?category=t-shirts", color: "bg-gray-100" },
  { name: "Shirts", to: "/shop?category=shirts", color: "bg-gray-200" },
  { name: "Hoodies", to: "/shop?category=hoodies", color: "bg-gray-300" },
  { name: "Jeans", to: "/shop?category=jeans", color: "bg-gray-100" },
  { name: "Joggers", to: "/shop?category=joggers", color: "bg-gray-200" },
  { name: "Jackets", to: "/shop?category=jackets", color: "bg-gray-300" },
];

export function CategoryCard({ category }) {
  return (
    <Link to={category.to} className="block group overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all duration-300 hover:border-black hover:shadow-xl hover:-translate-y-1">
      <div className={`relative h-64 overflow-hidden ${categoryColor(category.color)} flex items-center justify-center`}>
        <span className="text-black font-semibold text-lg uppercase tracking-wider opacity-70 group-hover:opacity-100 transition-opacity">{category.name}</span>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors"></div>
      </div>
    </Link>
  );
}

function categoryColor(color) {
  return color;
}
