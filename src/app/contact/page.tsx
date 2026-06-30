"use client";

import { HomeShell } from "@/components/layout/HomeShell";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { FaPhoneAlt, FaMapMarkerAlt, FaEnvelope, FaInstagram, FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { useState } from "react";
import { submitContactLead } from "@/services/contactService";

const SOCIAL_LINKS = [
  { icon: FaInstagram, href: "https://www.instagram.com/carlton_edu_kochi/", label: "Instagram" },
  { icon: FaFacebookF, href: "https://www.facebook.com/people/Carlton-Edu/61569380066723/", label: "Facebook" },
  { icon: FaTwitter, href: "https://x.com/carlton_edu", label: "Twitter" },
  { icon: FaLinkedinIn, href: "https://www.linkedin.com/company/carltonedu-trading-academy/", label: "LinkedIn" },
  { icon: FaYoutube, href: "https://www.youtube.com/@carltonedutradingacademy", label: "YouTube" },
] as const;

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ text: "", type: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatusMessage({ text: "", type: "" });
    
    try {
      await submitContactLead({
        fullName: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
      });
      setStatusMessage({ text: "Message sent successfully! We'll get back to you soon.", type: "success" });
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      console.error("Form Submission Error", error);
      setStatusMessage({ text: "Failed to send message. Please try again later.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <HomeShell>
      <Navbar />
      <main className="pt-24 lg:pt-32 pb-0 min-h-[80vh] flex flex-col">
        {/* Contact Hero Section */}
        <section className="relative py-16 lg:py-24 overflow-hidden">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="font-display text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl mb-6">
                Get In <span className="text-gradient-brand">Touch</span>
              </h1>
              <p className="mx-auto max-w-2xl text-lg text-muted sm:text-xl leading-relaxed">
                Have questions about our courses or need trading guidance? Our team is here to help you navigate your journey.
              </p>
            </motion.div>
          </div>

          {/* Decorative Orbs */}
          <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute top-1/2 right-1/4 translate-x-1/2 -translate-y-1/2 w-100 h-100 bg-accent/10 rounded-full blur-[100px] pointer-events-none" />
        </section>

        {/* Contact Content Section */}
        <section className="relative py-12 lg:py-20 mb-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
              {/* Left: Contact Info & Socials */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex flex-col justify-center space-y-12"
              >
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-8">Contact Information</h2>
                  
                  <div className="space-y-8">
                    <a href="tel:+917736622061" className="flex items-start gap-4 group cursor-pointer">
                      <div className="shrink-0 h-12 w-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center transition-colors group-hover:bg-primary/20 group-hover:border-primary/40">
                        <FaPhoneAlt className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-foreground mb-1 group-hover:text-accent transition-colors">Phone Number</h3>
                        <p className="text-muted leading-relaxed">+91 7736622061</p>
                      </div>
                    </a>

                    <a href="mailto:info@carltonedu.com" className="flex items-start gap-4 group cursor-pointer">
                      <div className="shrink-0 h-12 w-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center transition-colors group-hover:bg-primary/20 group-hover:border-primary/40">
                        <FaEnvelope className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-foreground mb-1 group-hover:text-accent transition-colors">Email Address</h3>
                        <p className="text-muted leading-relaxed">info@carltonedu.com</p>
                      </div>
                    </a>

                    <a href="https://maps.google.com/?q=TATHASTU+2nd+Floor,+Eloor+Road,+Appollo+Junction,+Kalamassery,+Kochi+-683+104" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group cursor-pointer">
                      <div className="shrink-0 h-12 w-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center transition-colors group-hover:bg-primary/20 group-hover:border-primary/40">
                        <FaMapMarkerAlt className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-foreground mb-1 group-hover:text-accent transition-colors">Office Location</h3>
                        <p className="text-muted leading-relaxed">
                          TATHASTU 2nd Floor, Eloor Road,<br />
                          Appollo Junction, Kalamassery,<br />
                          Kochi -683 104
                        </p>
                      </div>
                    </a>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-foreground mb-4">Follow Us</h3>
                  <div className="flex gap-4">
                    {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                      <motion.a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        whileHover={{ scale: 1.1, y: -2 }}
                        className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-surface/50 text-muted transition-all duration-300 hover:border-accent hover:text-accent hover:shadow-[0_0_15px_rgba(60,184,196,0.2)]"
                      >
                        <Icon className="h-5 w-5" />
                      </motion.a>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Right: Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <div className="glass-strong rounded-3xl p-8 lg:p-10 relative overflow-hidden border border-primary/20 shadow-2xl shadow-primary/5">
                  <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-accent/5 pointer-events-none" />
                  
                  <h2 className="text-2xl font-bold text-foreground mb-6 relative z-10">Send us a Message</h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-foreground/80">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-xl border border-primary/20 bg-surface/50 px-4 py-3 text-foreground placeholder:text-muted/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-all"
                        placeholder="John Doe"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium text-foreground/80">Email Address</label>
                        <input
                          type="email"
                          id="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full rounded-xl border border-primary/20 bg-surface/50 px-4 py-3 text-foreground placeholder:text-muted/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-all"
                          placeholder="john@example.com"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <label htmlFor="phone" className="text-sm font-medium text-foreground/80">Phone Number</label>
                        <input
                          type="tel"
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full rounded-xl border border-primary/20 bg-surface/50 px-4 py-3 text-foreground placeholder:text-muted/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-all"
                          placeholder="+91 00000 00000"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium text-foreground/80">Message</label>
                      <textarea
                        id="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full rounded-xl border border-primary/20 bg-surface/50 px-4 py-3 text-foreground placeholder:text-muted/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-all resize-none"
                        placeholder="How can we help you?"
                      />
                    </div>

                    {statusMessage.text && (
                      <div className={`p-4 rounded-xl text-sm font-medium ${statusMessage.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                        {statusMessage.text}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full rounded-xl bg-gradient-brand px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                    >
                      {loading ? "Sending..." : "Send Message"}
                    </button>
                  </form>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </HomeShell>
  );
}
