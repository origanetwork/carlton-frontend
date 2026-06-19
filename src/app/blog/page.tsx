"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { HiArrowRight, HiCalendar, HiClock } from "react-icons/hi";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GlowCard } from "@/components/ui/GlowCard";
import { HomeShell } from "@/components/layout/HomeShell";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const BLOG_POSTS = [
  {
    id: 1,
    title: "Understanding Market Liquidity: The Institutional Advantage",
    excerpt: "Learn how to spot institutional footprints and trade alongside the major banks rather than getting trapped in their liquidity sweeps.",
    category: "Trading Strategies",
    date: "Jun 18, 2026",
    readTime: "8 min read",
    image: "/assets/blog/blog_1.png"
  },
  {
    id: 2,
    title: "Mastering the XAU/USD Pair: Top Strategies for Gold Traders",
    excerpt: "Gold is highly volatile and respects technical levels perfectly if you know what to look for. Here are our top approaches.",
    category: "Market Analysis",
    date: "Jun 15, 2026",
    readTime: "6 min read",
    image: "/assets/blog/blog_2.png"
  },
  {
    id: 3,
    title: "Risk Management: The Psychology of Keeping Your Profits",
    excerpt: "A profitable strategy is useless without the psychological discipline to protect your capital. Discover the 1% rule.",
    category: "Psychology",
    date: "Jun 10, 2026",
    readTime: "5 min read",
    image: "/assets/blog/blog_3.png"
  }
];

export default function BlogPage() {
  return (
    <HomeShell>
      <Navbar />
      <main className="min-h-[80vh] pt-24 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        {/* Ambient background effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-primary/20 blur-[120px] rounded-full opacity-50" />
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-accent mb-6">
              Insights & Analysis
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight max-w-4xl"
          >
            Master the Markets with <span className="text-gradient-brand">Expert Knowledge</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-muted sm:text-lg max-w-2xl leading-relaxed"
          >
            Explore our curated collection of trading strategies, psychological insights, and institutional market breakdowns.
          </motion.p>
        </div>
      </section>

      {/* Blog Grid Section */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group h-full"
            >
              <GlowCard className="h-full p-0 overflow-hidden flex flex-col bg-surface-elevated/40 border border-primary/20 hover:border-primary/40 transition-colors">
                {/* Image Container */}
                <div className="relative h-60 w-full overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Category Badge overlay */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="backdrop-blur-md bg-black/50 border border-white/10 rounded-full px-3 py-1 text-xs font-semibold text-white tracking-wider uppercase shadow-lg">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content Container */}
                <div className="p-6 sm:p-8 flex flex-col flex-1">
                  {/* Meta data */}
                  <div className="flex items-center gap-4 text-xs font-medium text-muted/80 mb-4">
                    <div className="flex items-center gap-1.5">
                      <HiCalendar className="h-4 w-4 text-primary" />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <HiClock className="h-4 w-4 text-primary" />
                      {post.readTime}
                    </div>
                  </div>

                  {/* Title & Excerpt */}
                  <h3 className="font-display text-xl font-bold text-foreground group-hover:text-accent transition-colors line-clamp-2 mb-3">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed line-clamp-3 mb-6 flex-1">
                    {post.excerpt}
                  </p>

                  {/* Read More button */}
                  <div className="mt-auto">
                    <Link href={`/blog/${post.id}`} className="inline-flex items-center text-sm font-bold text-white group-hover:text-accent transition-colors">
                      Read Article
                      <HiArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Newsletter / CTA Section */}
      <section className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 mt-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-primary/30 bg-surface/50 p-8 sm:p-12 text-center backdrop-blur-xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-linear-to-r from-primary/10 via-transparent to-accent/10 opacity-50" />
          <h2 className="relative font-display text-3xl font-bold text-white sm:text-4xl">
            Never Miss a Trade Setup
          </h2>
          <p className="relative mt-4 mx-auto max-w-2xl text-muted">
            Subscribe to our newsletter to receive the latest market analysis, trading strategies, and exclusive academy updates directly to your inbox.
          </p>
          <div className="relative mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="w-full rounded-full border border-primary/30 bg-black/50 px-6 py-3.5 text-sm text-white focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            />
            <MagneticButton variant="primary" className="w-full sm:w-auto px-8 py-3.5 text-sm font-bold whitespace-nowrap">
              Subscribe
            </MagneticButton>
          </div>
        </motion.div>
      </section>
    </main>
    <Footer />
  </HomeShell>
  );
}
