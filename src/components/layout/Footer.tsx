"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaTwitter, FaYoutube, FaLinkedinIn, FaArrowRight, FaInstagram, FaFacebookF } from "react-icons/fa";
import { NAV_LINKS } from "@/lib/constants";
import { useState } from "react";

const SOCIAL_LINKS = [
  { icon: FaInstagram, href: "https://www.instagram.com/carlton_edu_kochi/", label: "Instagram" },
  { icon: FaFacebookF, href: "https://www.facebook.com/people/Carlton-Edu/61569380066723/", label: "Facebook" },
  { icon: FaTwitter, href: "https://x.com/carlton_edu", label: "Twitter" },
  { icon: FaLinkedinIn, href: "https://www.linkedin.com/company/carltonedu-trading-academy/", label: "LinkedIn" },
  { icon: FaYoutube, href: "https://www.youtube.com/@carltonedutradingacademy", label: "YouTube" },
] as const;

const FOOTER_LINKS = [
  { 
    title: "Platform", 
    links: [
      { label: "Home", href: "/" },
      { label: "Courses", href: "#courses" },
      { label: "Learning Path", href: "#path" }
    ] 
  },
  { 
    title: "Resources", 
    links: [
      { label: "Mentors", href: "/#mentors" },
      { label: "Reviews", href: "/#reviews" },
      { label: "Blog", href: "/blog" }
    ] 
  },
  { 
    title: "Company", 
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "#" }
    ] 
  },
] as const;

export function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail("");
  };

  return (
    <footer className="relative border-t border-primary/20 bg-surface/90 py-16 backdrop-blur-2xl overflow-hidden">
      {/* Premium ambient glows */}
      <div className="pointer-events-none absolute -bottom-48 -left-48 z-0 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
      <div className="pointer-events-none absolute -top-48 -right-48 z-0 h-96 w-96 rounded-full bg-accent/5 blur-[120px]" />

      {/* Top border light beam */}
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/50 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-6 lg:gap-8">
          {/* Logo & Description Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 flex flex-col gap-6 items-center text-center lg:items-start lg:text-left"
          >
            <a href="#" className="flex items-center gap-3 group">
              <div className="relative h-10 w-28 sm:w-32 shrink-0 transition-transform duration-300 group-hover:scale-105 bg-white rounded-xl p-2 shadow-sm">
                {/* Glow ring behind logo */}
                <div className="absolute inset-0 rounded-xl bg-accent/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Image
                  src="/assets/logo.png"
                  alt="Carlton Trading Academy"
                  fill
                  className="object-contain relative z-10"
                />
              </div>
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-muted">
              The premium forex trading education hub. Master the markets with
              structured learning, live analysis, and institutional strategies.
            </p>

            <div className="flex gap-3">
              {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/20 bg-surface/50 text-muted transition-all duration-300 hover:border-accent hover:text-accent hover:shadow-[0_0_15px_rgba(60,184,196,0.2)]"
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-3">
            {FOOTER_LINKS.map((group, gi) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: gi * 0.1 }}
                className="flex flex-col gap-4 items-center text-center lg:items-start lg:text-left"
              >
                <h4 className="font-display text-base font-semibold uppercase tracking-wider text-white">
                  {group.title}
                </h4>
                <ul className="space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="group flex items-center text-base text-muted transition-colors hover:text-white"
                      >
                        {/* Slide-in arrow for premium touch */}
                        <span className="mr-0 max-w-0 opacity-0 transition-all duration-300 group-hover:mr-2 group-hover:max-w-2.5 group-hover:opacity-100 text-accent">
                          →
                        </span>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Newsletter Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col gap-4 items-center text-center lg:items-start lg:text-left"
          >
            <h4 className="font-display text-base font-semibold uppercase tracking-wider text-white">
              Newsletter
            </h4>
            <p className="text-sm leading-relaxed text-muted">
              Subscribe to receive weekly institutional market insights.
            </p>
            <form onSubmit={handleSubscribe} className="relative mt-2 w-full max-w-sm">
              <input
                type="email"
                required
                suppressHydrationWarning
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full rounded-lg border border-primary/20 bg-surface-elevated/50 px-4 py-2.5 pr-12 text-sm text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-all"
              />
              <button
                type="submit"
                suppressHydrationWarning
                className="absolute right-1.5 top-1.5 flex h-8 w-8 items-center justify-center rounded-md bg-primary text-foreground transition-all duration-300 hover:bg-accent hover:shadow-[0_0_10px_rgba(60,184,196,0.4)]"
                aria-label="Subscribe"
              >
                <FaArrowRight className="h-3 w-3" />
              </button>
            </form>
          </motion.div>
        </div>

        {/* Bottom copyright bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-primary/10 pt-8 sm:flex-row">
          <p className="text-xs text-muted/60">
            &copy; {new Date().getFullYear()} Carlton Trading Academy. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-muted/60 transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
