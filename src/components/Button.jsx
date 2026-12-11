import { cn } from "../lib/utils";
import { Link } from "react-router-dom";

export function Button({ children, className = "", variant = "primary", disabled, onClick, type = "button" }) {
  const base = "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  const variants = {
    primary: "bg-black text-white focus:ring-black hover:bg-gray-900 px-6 py-2.5",
    secondary: "bg-white text-black border border-black focus:ring-black hover:bg-gray-50 px-6 py-2.5",
    outline: "border border-black text-black focus:ring-black hover:bg-gray-50 px-6 py-2.5",
    ghost: "text-black hover:bg-gray-100 focus:ring-black px-4 py-2",
    danger: "bg-black text-white focus:ring-black hover:bg-gray-900 px-6 py-2.5",
  };
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={cn(base, variants[variant], className)}>
      {children}
    </button>
  );
}
