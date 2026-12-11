export default function About() {
  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <nav className="mb-16 text-sm text-gray-600">
          <a href="/" className="hover:text-black">Home</a>
          <span className="mx-1 text-gray-300">/</span>
          <span className="text-black">About Us</span>
        </nav>
        <h1 className="text-5xl font-bold text-black mb-6 tracking-tight text-center">About Branded Bangru</h1>

        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold text-black mb-2 tracking-tight">Fashion That Fits Your Everyday Life.</h2>
          <p className="text-gray-700 leading-relaxed text-lg mb-6">
            Welcome to Branded Bangru Clothing, a clothing store based in Narwana, Haryana. We believe that everyday fashion should be comfortable, stylish and accessible. Our aim is to bring together modern clothing styles and everyday fashion choices for customers who love expressing themselves through what they wear.
          </p>
          <p className="text-gray-700 leading-relaxed text-lg mb-6">
            From casual everyday outfits to modern fashion essentials, Branded Bangru Clothing is focused on making your everyday style simple and confident.
          </p>
        </div>

        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold text-black mb-2 tracking-tight">Our Collections</h2>
          <p className="text-gray-700 leading-relaxed text-lg mb-6">
            Explore a variety of clothing categories for different styles and preferences, including:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "T-Shirts",
              "Shirts",
              "Hoodies",
              "Jeans",
              "Joggers & Pants",
              "Jackets",
              "Shorts",
              "Fashion Accessories",
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-2xl border border-gray-100 bg-white flex flex-col items-center text-center hover:shadow-xl hover:border-black transition-all duration-300">
                <span className="text-black font-semibold text-lg mb-2">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-16 border-t border-gray-100 pt-16 text-center">
          <h2 className="text-3xl font-bold text-black mb-2 tracking-tight">Our Approach</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Style", text: "Modern and everyday fashion." },
              { title: "Comfort", text: "Clothing choices for everyday occasions." },
              { title: "Value", text: "Mid-range fashion positioning." },
              { title: "Variety", text: "Fashion options for men, women and unisex collections." },
            ].map((item, i) => (
              <div key={i} className="p-8 rounded-2xl border border-gray-200 bg-white">
                <span className="text-xs font-bold uppercase text-gray-400 tracking-wider mb-4 block">{i + 1}</span>
                <h3 className="text-lg font-bold text-black mb-4">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-16 border-t border-gray-100 pt-16 text-center">
          <h2 className="text-3xl font-bold text-black mb-2 tracking-tight">Visit Our Store</h2>
          <div className="p-8 rounded-2xl border border-gray-200 bg-white">
            <p className="text-black font-medium text-lg mb-2">Branded Bangru Clothing</p>
            <p className="text-gray-600 mb-2">
              Bus Stand Road, Near ICS Coaching Centre,<br />
              Hanuman Nagar, Narwana,<br />
              Haryana – 126116, India.
            </p>
            <p className="text-gray-600 mt-4">Phone: +91 70270 00753</p>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-16">
          <div className="p-8 rounded-2xl border border-gray-200 bg-gray-50 text-center">
            <p className="text-gray-600 text-lg mb-4">"Wear Your Style. Own Your Everyday."</p>
            <p className="text-black font-bold text-xl">Branded Bangru Clothing – Your Everyday Fashion Destination.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
