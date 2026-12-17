import { useState } from "react";

export function Newsletter() {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubscribed(true);
  };

  if (subscribed) {
    return (
      <section className="bg-charcoal text-white py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-16 h-16 rounded-full bg-taupe flex items-center justify-center mx-auto mb-8">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8 text-white" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}>
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          <h2 className="text-4xl font-bold mb-6 tracking-tight">Subscribed!</h2>
          <p className="text-white/80 mb-10 text-lg">Thank you for joining our mailing list.</p>
          <button onClick={() => setSubscribed(false)} className="bg-white text-charcoal px-10 py-4 rounded-full font-semibold hover:bg-taupe/10 transition-colors whitespace-nowrap">Subscribe Again</button>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-charcoal text-white py-24 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6 tracking-tight">Join our mailing list</h2>
        <p className="text-white/80 mb-10 text-lg">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            required
            className="flex-1 px-6 py-4 rounded-full border border-stone bg-transparent text-white hover:border-white transition-colors focus:outline-none focus:ring-2 focus:ring-white placeholder-white/60"
          />
          <button className="bg-white text-charcoal px-10 py-4 rounded-full font-semibold hover:bg-taupe/10 transition-colors whitespace-nowrap">Subscribe</button>
        </form>
      </div>
    </section>
  );
}

export function AnnouncementBar() {
  return (
    <div className="bg-charcoal text-white text-center text-xs font-semibold py-3 px-4 uppercase tracking-wider">
      Free shipping on all orders above ₹2,999 &bull; New arrivals every week
    </div>
  );
}
