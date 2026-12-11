import { Hero } from "../components/Hero";
import { CategoryCard, categories } from "../components/CategoryCard";
import { ProductCard } from "../components/ProductCard";
import { Newsletter } from "../components/Newsletter";
import { AnnouncementBar } from "../components/Newsletter";
import { SectionHeader } from "../components/SectionHeader";
import { getNewArrivals, getBestSellers } from "../data/products";
import { Link } from "react-router-dom";

const sections = [
  { title: "Men's Collection", slug: "men", to: "/men", color: "bg-gray-100" },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white">
      <AnnouncementBar />
      <Hero />
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Shop by Category"
            subtitle="Explore our curated collections"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((cat) => (
              <CategoryCard key={cat.slug} category={cat} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white border-y border-gray-100 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="New Arrivals"
            subtitle="Fresh drops for the season"
            action={
              <Link to="/shop?sort=new" className="text-sm font-semibold text-black hover:text-gray-600 transition-colors">
                View all &rarr;
              </Link>
            }
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
            {getNewArrivals().map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Best Sellers"
            subtitle="Loved by our community"
            action={
              <Link to="/shop?sort=bestsellers" className="text-sm font-semibold text-black hover:text-gray-600 transition-colors">
                View all &rarr;
              </Link>
            }
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
            {getBestSellers().map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4">
        <div className="max-w-2xl mx-auto">
          {sections.map((s) => (
            <div key={s.slug} className={`group relative aspect-video overflow-hidden rounded-2xl border border-gray-100 ${s.color} flex items-center justify-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1`}>
              <img src="/men's collection/Shop men's collections.png" alt="Shop Men's Collection" className="absolute inset-0 z-0 w-full h-full object-contain object-center" />
              <div className="absolute inset-0 z-10 bg-black/40"></div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
              <Link to={s.to} className="relative z-10 bg-black text-white px-10 py-4 rounded-full font-semibold hover:bg-gray-800 transition-colors shadow-lg">
                Shop {s.title}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 border-y border-gray-100 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Brand Story"
            subtitle="Premium casual clothing for the everyday."
            action={
              <Link to="/about" className="text-sm font-semibold text-black hover:text-gray-600 transition-colors">
                Read more &rarr;
              </Link>
            }
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-gray-600 leading-relaxed text-lg">
                Branded Bangru was born from a simple belief: great style should be comfortable, accessible, and made to last.
              </p>
              <p className="text-gray-600 leading-relaxed text-lg">
                We create premium, modern and comfortable clothing exclusively for men, designed for everyday style and confidence.
              </p>
            </div>
            <div className="relative h-80 rounded-2xl overflow-hidden border border-gray-200 bg-gray-200 flex items-center justify-center transition-all duration-300 hover:border-black aspect-video">
              <img src="/Brand Story Image.png" alt="Brand Story" className="w-full h-full object-contain object-center" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <SectionHeader title="Special Offers" subtitle="Free shipping on orders above ₹2,999. Sign up for 10% off your first order." />
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <form onSubmit={(e) => { e.preventDefault(); alert("Thank you for subscribing to our special offers!"); }} className="flex flex-col sm:flex-row gap-3 w-full">
                <input type="email" placeholder="Enter your email" required className="flex-1 px-6 py-4 rounded-full border border-gray-300 hover:border-black hover:ring-2 hover:ring-black focus:border-black focus:ring-2 focus:ring-black focus:outline-none text-lg transition-colors duration-200" />
                <button className="bg-black text-white px-10 py-4 rounded-full font-semibold hover:bg-gray-800 transition-colors whitespace-nowrap">Get Offer</button>
              </form>
            </div>
        </div>
      </section>

      <section className="py-24 px-4 border-y border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <SectionHeader title="Customer Reviews" subtitle="What our community is saying" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-8 border border-gray-100 rounded-2xl bg-white">
                <div className="flex text-yellow-500 text-sm mb-6">★★★★★</div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">"Love the quality and fit. These are my new go-to tees."</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-black font-medium">AR</div>
                  <div>
                    <p className="text-sm font-semibold text-black">Alex R.</p>
                    <p className="text-xs text-gray-500">Verified Buyer</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <SectionHeader title="Instagram Gallery" subtitle="Follow us @brandedbangru" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2">
            {[1,2,3,4,5,6,7,8,9,10,11,12].map((i) => (
              <div key={i} className="aspect-square bg-gray-200 rounded-xl overflow-hidden flex items-center justify-center group hover:scale-105 transition-transform duration-300">
                <span className="text-xs text-gray-500 group-hover:opacity-0 transition-opacity">IMG {i}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
