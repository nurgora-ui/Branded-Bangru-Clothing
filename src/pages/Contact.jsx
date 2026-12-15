import { useState } from "react";
import { Button } from "../components/Button";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSent(true);
    }, 1000);
  };

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-7xl mx-auto">
        <nav className="mb-16 text-sm text-charcoal/80">
          <a href="/" className="hover:text-charcoal">Home</a>
          <span className="mx-1 text-charcoal/50">/</span>
          <span className="text-charcoal">Contact</span>
        </nav>
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-charcoal mb-2 tracking-tight">Contact Us</h1>
          <p className="text-charcoal/80 text-lg">Have a question? We'd love to hear from you.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="block text-sm font-bold text-charcoal">Full name</label>
                <input type="text" required className="w-full px-5 py-4 border border-stone rounded-xl focus:border-charcoal focus:ring-2 focus:ring-charcoal outline-none text-lg" />
              </div>
              <div className="space-y-4">
                <label className="block text-sm font-bold text-charcoal">Email address</label>
                <input type="email" required className="w-full px-5 py-4 border border-stone rounded-xl focus:border-charcoal focus:ring-2 focus:ring-charcoal outline-none text-lg" />
              </div>
            </div>
            <div className="space-y-4">
              <label className="block text-sm font-bold text-charcoal">Subject</label>
              <select className="w-full px-5 py-4 border border-stone rounded-xl focus:border-charcoal focus:ring-2 focus:ring-charcoal outline-none text-lg">
                <option>General inquiry</option>
                <option>Order status</option>
                <option>Returns & exchanges</option>
                <option>Wholesale</option>
              </select>
            </div>
            <div className="space-y-4">
              <label className="block text-sm font-bold text-charcoal">Message</label>
              <textarea required rows="5" className="w-full px-5 py-4 border border-stone rounded-xl focus:border-charcoal focus:ring-2 focus:ring-charcoal outline-none text-lg"></textarea>
            </div>
            <Button disabled={submitting} className="w-full py-5 text-lg">
              {submitting ? "Sending..." : "Send message"}
            </Button>
          </form>
          {sent && <div className="p-8 rounded-2xl border border-taupe/20 bg-taupe/10 text-taupe text-sm">Thank you! We've received your message and will get back to you soon.</div>}

          <div className="space-y-12">
            <div className="p-8 rounded-2xl border border-stone bg-white">
              <h2 className="text-3xl font-bold text-charcoal mb-2 tracking-tight text-center">Get in touch</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-charcoal mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-charcoal">Email</p>
                    <p className="text-sm text-charcoal/80">support@brandedbangruclothing.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-charcoal mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-charcoal">Phone</p>
                    <p className="text-sm text-charcoal/80">+91 70270 00753</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-charcoal mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-charcoal">Address</p>
                    <p className="text-sm text-charcoal/80">Narwana, Haryana, India</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-charcoal mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-charcoal">Hours</p>
                    <p className="text-sm text-charcoal/80">10:00 AM - 9:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
