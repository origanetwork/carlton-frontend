"use client";

import { HomeShell } from "@/components/layout/HomeShell";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { HiArrowLeft, HiCalendar, HiClock } from "react-icons/hi";
import { useParams } from "next/navigation";

// Mock data for the detail page
const BLOG_POSTS = [
  {
    id: "1",
    title: "Understanding Market Liquidity: The Institutional Advantage",
    excerpt: "Learn how to spot institutional footprints and trade alongside the major banks rather than getting trapped in their liquidity sweeps.",
    content: "When retail traders look at a chart, they see support and resistance. When institutional traders look at a chart, they see liquidity pools. The key difference between consistency and constantly getting stopped out lies in understanding how market makers engineer liquidity.\n\nIn this article, we'll dive deep into the concepts of buy-side and sell-side liquidity. We'll explore why breakouts often fail and how to position yourself before the 'smart money' makes its move. By the end, you'll start looking at double tops and double bottoms not as unbreakable walls, but as targets.",
    category: "Trading Strategies",
    date: "Jun 18, 2026",
    readTime: "8 min read",
    image: "/assets/blog/blog_1.png",
    author: {
      name: "Midhun Manohar",
      role: "Systems Trader",
      avatar: "/assets/midun.webp"
    }
  },
  {
    id: "2",
    title: "Mastering the XAU/USD Pair: Top Strategies for Gold Traders",
    excerpt: "Gold is highly volatile and respects technical levels perfectly if you know what to look for. Here are our top approaches.",
    content: "Trading Gold (XAU/USD) is not for the faint of heart. Its extreme volatility can blow accounts in minutes, but for the disciplined trader, it offers unparalleled opportunities. Gold respects technical boundaries with incredible precision, but it also reacts aggressively to macroeconomic news.\n\nHere we outline our top three strategies for trading gold, focusing on session overlaps, volume nodes, and key psychological levels. Master these, and XAU/USD will become your most profitable asset.",
    category: "Market Analysis",
    date: "Jun 15, 2026",
    readTime: "6 min read",
    image: "/assets/blog/blog_2.png",
    author: {
      name: "Ilyas",
      role: "Price Action Specialist",
      avatar: "/assets/ilyas.webp"
    }
  },
  {
    id: "3",
    title: "Risk Management: The Psychology of Keeping Your Profits",
    excerpt: "A profitable strategy is useless without the psychological discipline to protect your capital. Discover the 1% rule.",
    content: "You can have a strategy with a 70% win rate and still lose all your money. How? Poor risk management and emotional trading. The difference between amateur traders and professionals is not their ability to predict the market—it's their ability to manage risk.\n\nIn this psychological deep dive, we explore the 1% rule, how to handle drawdowns without revenge trading, and the mental frameworks required to treat trading like a business rather than a casino.",
    category: "Psychology",
    date: "Jun 10, 2026",
    readTime: "5 min read",
    image: "/assets/blog/blog_3.png",
    author: {
      name: "Haris",
      role: "Risk Manager",
      avatar: "/assets/haris.webp"
    }
  }
];

export default function BlogDetailPage() {
  const params = useParams();
  const postId = params.id as string;
  const post = BLOG_POSTS.find(p => p.id === postId) || BLOG_POSTS[0];

  return (
    <HomeShell>
      <Navbar />
      <main className="min-h-[80vh] pt-32 pb-20">
        <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Back button */}
          <Link href="/blog" className="inline-flex items-center text-sm font-semibold text-muted hover:text-accent transition-colors mb-8">
            <HiArrowLeft className="mr-2 h-4 w-4" />
            Back to Articles
          </Link>

          {/* Header */}
          <header className="mb-12">
            <div className="flex items-center gap-4 text-xs font-medium text-primary mb-4">
              <span className="rounded-full bg-primary/10 border border-primary/20 px-3 py-1 uppercase tracking-wider">
                {post.category}
              </span>
              <div className="flex items-center gap-1.5 text-muted">
                <HiCalendar className="h-4 w-4" />
                {post.date}
              </div>
              <div className="flex items-center gap-1.5 text-muted">
                <HiClock className="h-4 w-4" />
                {post.readTime}
              </div>
            </div>
            
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
              {post.title}
            </h1>

            {/* Author */}
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 rounded-full overflow-hidden border border-primary/20">
                <Image src={post.author.avatar} alt={post.author.name} fill className="object-cover object-top" />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">{post.author.name}</p>
                <p className="text-xs text-muted">{post.author.role}</p>
              </div>
            </div>
          </header>

          {/* Featured Image */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative w-full aspect-video rounded-3xl overflow-hidden mb-12 border border-primary/20"
          >
            <Image src={post.image} alt={post.title} fill className="object-cover" priority />
          </motion.div>

          {/* Article Content */}
          <div className="prose prose-invert prose-lg max-w-none prose-headings:font-display prose-headings:text-foreground prose-p:text-muted prose-a:text-accent hover:prose-a:text-accent-light">
            <p className="text-xl leading-relaxed text-foreground/90 font-medium mb-8">
              {post.excerpt}
            </p>
            {post.content.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="mb-6 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </HomeShell>
  );
}
