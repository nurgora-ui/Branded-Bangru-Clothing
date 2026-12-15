import { Link } from "react-router-dom";

export function Hero() {
  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-charcoal">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/90 to-charcoal/40"></div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block px-5 py-2 text-[10px] font-bold tracking-[0.3em] text-charcoal/50 uppercase mb-8 border border-white/20 rounded-full bg-charcoal/50 backdrop-blur-sm">New Season • Drop 01</span>
        <h1 className="text-6xl md:text-8xl font-black leading-none mb-8 text-white tracking-tight text-balance">
          Wear Your Style. Own Every Day.
        </h1>
        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
          Discover premium everyday essentials for men, women and unisex. Made for comfort, designed for your everyday style.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <Link to="/shop" className="bg-white text-charcoal px-10 py-4 rounded-full font-semibold hover:bg-taupe/10 transition-colors group relative overflow-hidden">
            <span className="relative z-10">Shop Collection</span>
          </Link>
          <a href="#brand-story" className="bg-transparent text-white border border-white/30 px-10 py-4 rounded-full font-semibold hover:bg-white/10 hover:border-white transition-colors group relative overflow-hidden">
            <span className="relative z-10">Brand Story</span>
          </a>
          <Link to="/about" className="bg-white/10 text-white px-10 py-4 rounded-full font-semibold hover:bg-white/20 transition-colors group relative overflow-hidden">
            <span className="relative z-10">About Us</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
