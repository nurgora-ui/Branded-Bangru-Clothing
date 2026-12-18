import { useState } from "react";
import { Button } from "../components/Button";
import { Mail, Phone, MapPin, Clock, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "General inquiry",
    message: "",
  });
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status) setStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setStatus({ type: "success", message: "Thank you! We've received your message and will get back to you soon." });
        setFormData({ name: "", email: "", subject: "General inquiry", message: "" });
      } else {
        setStatus({ type: "error", message: data.message || "Failed to send message. Please try again." });
      }
    } catch (err) {
      setStatus({ type: "error", message: "Network error. Please check your connection and try again." });
    } finally {
      setSubmitting(false);
    }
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
          <form onSubmit={handleSubmit} className="space-y-8" noValidate>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="block text-sm font-bold text-charcoal">Full name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-5 py-4 border border-stone rounded-xl focus:border-charcoal focus:ring-2 focus:ring-charcoal outline-none text-lg"
                />
              </div>
              <div className="space-y-4">
                <label className="block text-sm font-bold text-charcoal">Email address</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-5 py-4 border border-stone rounded-xl focus:border-charcoal focus:ring-2 focus:ring-charcoal outline-none text-lg"
                />
              </div>
            </div>
            <div className="space-y-4">
              <label className="block text-sm font-bold text-charcoal">Subject</label>
              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-5 py-4 border border-stone rounded-xl focus:border-charcoal focus:ring-2 focus:ring-charcoal outline-none text-lg"
              >
                <option value="General inquiry">General inquiry</option>
                <option value="Order status">Order status</option>
                <option value="Returns & exchanges">Returns & exchanges</option>
                <option value="Wholesale">Wholesale</option>
              </select>
            </div>
            <div className="space-y-4">
              <label className="block text-sm font-bold text-charcoal">Message</label>
              <textarea
                name="message"
                required
                rows="5"
                value={formData.message}
                onChange={handleChange}
                className="w-full px-5 py-4 border border-stone rounded-xl focus:border-charcoal focus:ring-2 focus:ring-charcoal outline-none text-lg"
              />
            </div>
            <Button type="submit" disabled={submitting} className="w-full py-5 text-lg">
              {submitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" /> Sending...
                </>
              ) : (
                "Send message"
              )}
            </Button>

            {status && (
              <div
                className={`p-6 rounded-2xl border flex items-start gap-4 ${
                  status.type === "success"
                    ? "border-taupe/20 bg-taupe/10 text-taupe"
                    : "border-red-200 bg-red-50 text-red-700"
                }`}
              >
                {status.type === "success" ? (
                  <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                )}
                <p className="text-sm">{status.message}</p>
              </div>
            )}
          </form>

          <div className="space-y-12">
            <div className="p-8 rounded-2xl border border-stone bg-white">
              <h2 className="text-3xl font-bold text-charcoal mb-2 tracking-tight text-center">Get in touch</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-charcoal mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-charcoal">Email</p>
                    <p className="text-sm text-charcoal/80">nurgora786@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-charcoal mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-charcoal">Phone</p>
                    <p className="text-sm text-charcoal/80">+91 97296 93487</p>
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