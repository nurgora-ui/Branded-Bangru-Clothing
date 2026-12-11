import { Link } from "react-router-dom";

export function Logo({ className = "", size = "md" }) {
  const sizeMap = {
    sm: "text-base",
    md: "text-xl",
    lg: "text-2xl",
  };
  return (
    <Link to="/" className={`flex items-center gap-2 ${sizeMap[size]} font-bold tracking-tight ${className}`}>
      <div className="flex-shrink-0 bg-black text-white rounded-md flex items-center justify-center font-bold">
        <span className={size === "lg" ? "text-xl" : size === "md" ? "text-lg" : "text-base"}>BB</span>
      </div>
      <span className="text-black uppercase tracking-wider">Branded</span>
      <span className="text-gray-600 font-medium uppercase tracking-wider">Bangru</span>
    </Link>
  );
}

export default Logo;
