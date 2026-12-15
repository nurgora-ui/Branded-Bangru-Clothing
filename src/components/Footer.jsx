import { Link } from "react-router-dom";
import { Mail, Phone, Clock, Link as LinkIcon } from "lucide-react";
import { Logo } from "../components/Logo";

const links = [
  { name: "Home", to: "/" },
  { name: "Shop", to: "/shop" },
  { name: "Men", to: "/men" },
  { name: "About", to: "/about" },
  { name: "Contact", to: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-charcoal text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-16 mb-20">
          <div>
            <Logo size="md" className="mb-6 block" />
            <p className="text-white/80 text-sm leading-relaxed max-w-xs">
              Wear Your Style. Own Your Everyday. Premium casual clothing for men, women and unisex.
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase text-white/70 tracking-wider mb-6">Shop</p>
            <ul className="space-y-4 text-sm text-white/80">
              {links.map((l) => (
                <li key={l.name}><Link to={l.to} className="hover:text-white transition-colors capitalize">{l.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-bold uppercase text-white/70 tracking-wider mb-6">Support</p>
            <ul className="space-y-4 text-sm text-white/80">
              <li><a href="mailto:support@brandedbangruclothing.com" className="hover:text-white transition-colors flex items-center gap-2"><Mail className="w-4 h-4" /> support@brandedbangruclothing.com</a></li>
              <li><a href="tel:+917027000753" className="hover:text-white transition-colors flex items-center gap-2"><Phone className="w-4 h-4" /> +91 70270 00753</a></li>
              <li className="flex items-center gap-2"><Clock className="w-4 h-4" /> <span className="text-white/80">10:00 AM - 9:00 PM</span></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-bold uppercase text-white/70 tracking-wider mb-6">Follow</p>
            <div className="flex gap-4">
              {[1, 2, 3].map((i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                  <LinkIcon className="w-5 h-5 text-white" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-white/60">
          <p>© {new Date().getFullYear()} Branded Bangru Clothing. All rights reserved.</p>
          <p className="hidden md:block">INR (₹) &bull; India</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
