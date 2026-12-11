import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { cn } from "../lib/utils";
import { Logo } from "./Logo";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const links = [
  { name: "Home", to: "/" },
  { name: "About", to: "/about" },
  { name: "Shop", to: "/shop" },
  { name: "Men", to: "/men" },
  { name: "Contact", to: "/contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const { user, signOut } = useAuth();
  const { itemCount } = useCart();
  const { isInWishlist } = useWishlist();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-4">
            <Logo size="lg" className="mr-2" />
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-wide">
            {links.map((l) => (
              <Link
                key={l.name}
                to={l.to}
                className={cn(
                  "text-gray-600 hover:text-black transition-colors",
                  location.pathname === l.to ? "text-black font-semibold" : ""
                )}
              >
                {l.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <button className="text-gray-600 hover:text-black transition-colors relative" onClick={() => setSearchOpen(true)}>
              <Search className="w-5 h-5" />
              <span className="sr-only">Search</span>
            </button>
            <Link to="/wishlist" className="relative text-gray-600 hover:text-black transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}>
                <path d="M4 31a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <path d="M16 31V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v26" />
                <path d="M8.5 10.5a2 2 0 1 1 4 0v26a2 2 0 0 1-2 2z" />
              </svg>
              <span className="sr-only">Wishlist</span>
            </Link>
            <Link to="/cart" className="relative text-gray-600 hover:text-black transition-colors group">
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center group-hover:bg-gray-800 transition-colors">
                  {itemCount}
                </span>
              )}
              <span className="sr-only">Cart</span>
            </Link>
            <button className="md:hidden p-2 text-gray-600 hover:text-black transition-colors" onClick={() => setMenuOpen(true)}>
              <Menu className="w-5 h-5" />
              <span className="sr-only">Menu</span>
            </button>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="flex justify-end pt-2">
            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-600">{user.name || user.email}</span>
                <button onClick={signOut} className="text-sm text-red-600 hover:text-red-800 underline">Sign out</button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className="text-sm text-gray-600 hover:text-black transition-colors">Sign in</Link>
                <Link to="/signup" className="text-sm text-black border border-black px-3 py-1.5 rounded hover:bg-black hover:text-white transition-colors">Create account</Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="bg-white border-b border-black/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
              <nav className="flex flex-col gap-2 md:flex-row md:gap-8">
                <p className="text-xs font-bold uppercase text-gray-400 tracking-wider mb-3 md:mb-0 hidden md:block">Collections</p>
                {links.map((l) => (
                  <Link key={l.name} to={l.to} className="text-sm text-gray-600 hover:text-black transition-colors md:py-0 py-2">
                    {l.name}
                  </Link>
                ))}
              </nav>
              <div className="flex flex-col gap-3 w-full md:w-auto md:ml-auto pt-4 md:pt-0">
                <button className="w-full md:w-auto text-left py-2 text-sm text-gray-600 hover:text-black" onClick={() => setSearchOpen(true)}>
                  <Search className="w-4 h-4 mr-2" /> Search
                </button>
                <div className="border-t border-black/10 pt-3 flex flex-col gap-2">
                  {user ? (
                    <>
                      <p className="text-sm text-black text-truncate max-w-xs">{user.email}</p>
                      <button onClick={signOut} className="text-sm text-red-600 hover:text-red-800 underline">Sign out</button>
                    </>
                  ) : (
                    <>
                      <Link to="/login" className="text-sm text-gray-600 hover:text-black">Sign in</Link>
                      <Link to="/signup" className="text-sm text-gray-600 hover:text-black">Create account</Link>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {searchOpen && (
        <div className="fixed inset-0 z-[60] bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <button onClick={() => setSearchOpen(false)} className="absolute right-4 top-4 p-2 text-gray-400 hover:text-black">
              <X className="w-6 h-6" />
              <span className="sr-only">Close search</span>
            </button>
            <div className="relative max-w-md mx-auto mb-8">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}>
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-4 border border-gray-200 rounded-lg focus:border-black focus:ring-2 focus:ring-black outline-none text-lg"
              />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
