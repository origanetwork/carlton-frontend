"use client";

import { HomeShell } from "@/components/layout/HomeShell";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { HiOutlineLightBulb, HiOutlineShieldCheck, HiOutlineGlobeAlt, HiOutlineUserGroup } from "react-icons/hi";
import Image from "next/image";

const ABOUT_IMAGES = [
  "/assets/about/1.webp",
  "/assets/about/2.webp",
  "/assets/about/3.webp",
  "/assets/about/4.webp",
  "/assets/about/5.webp",
  "/assets/about/6.webp",
  "/assets/about/7.webp",
  "/assets/about/8.webp",
];

export default function AboutPage() {
  return (
    <HomeShell>
      <Navbar />
      <main className="pt-24 lg:pt-32 pb-0 min-h-[80vh] flex flex-col">
        {/* About Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="font-display text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl mb-6">
                About <span className="text-gradient-brand">Carlton Trading</span>
              </h1>
              <p className="mx-auto max-w-2xl text-lg text-muted sm:text-xl leading-relaxed">
                We are on a mission to empower individuals with the knowledge, tools, and confidence 
                to conquer the financial markets and achieve true independence.
              </p>
            </motion.div>
          </div>

          {/* Decorative Orbs */}
          <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute top-1/2 right-1/4 translate-x-1/2 -translate-y-1/2 w-100 h-100 bg-accent/10 rounded-full blur-[100px] pointer-events-none" />
        </section>

        {/* Mission & Vision Section */}
        <section className="relative py-16 bg-surface-elevated/50 border-y border-primary/10">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Mission */}
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="glass-strong rounded-2xl p-10 relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="h-14 w-14 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center mb-6">
                  <HiOutlineShieldCheck className="h-7 w-7 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
                <p className="text-muted leading-relaxed">
                  To democratize institutional-grade forex education. We strive to provide transparent, 
                  actionable, and high-quality training that bridges the gap between retail traders and 
                  professional market makers.
                </p>
              </motion.div>

              {/* Vision */}
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="glass-strong rounded-2xl p-10 relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-linear-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="h-14 w-14 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center mb-6">
                  <HiOutlineLightBulb className="h-7 w-7 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Our Vision</h3>
                <p className="text-muted leading-relaxed">
                  To build a global community of consistently profitable traders who navigate the 
                  markets with discipline, robust risk management, and unparalleled analytical skills.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

               {/* Gallery Section */}
        <section className="py-24 relative overflow-hidden bg-surface-elevated/30 border-t border-primary/10">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Life at Carlton
              </h2>
              <p className="text-muted max-w-2xl mx-auto">
                A glimpse into our trading floors, community events, and the environment where traders are made.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {ABOUT_IMAGES.map((src, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative aspect-square rounded-2xl overflow-hidden group cursor-pointer"
                >
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                  <Image
                    src={src}
                    alt={`Carlton Trading Gallery ${idx + 1}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-24 relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Our Core Values
              </h2>
              <p className="text-muted max-w-2xl mx-auto">
                The principles that guide our teaching and trading philosophy.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: HiOutlineGlobeAlt,
                  title: "Transparency",
                  desc: "We don't sell get-rich-quick dreams. We teach real market mechanics and the hard truths of trading."
                },
                {
                  icon: HiOutlineUserGroup,
                  title: "Community",
                  desc: "Trading can be lonely. We foster a collaborative environment where learners grow together."
                },
                {
                  icon: HiOutlineShieldCheck,
                  title: "Excellence",
                  desc: "We hold ourselves to the highest standards, constantly updating our curriculum to match market conditions."
                }
              ].map((val, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="glass rounded-2xl p-8 text-center hover:-translate-y-2 transition-transform duration-300"
                >
                  <div className="mx-auto h-16 w-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
                    <val.icon className="h-8 w-8 text-primary-light" />
                  </div>
                  <h4 className="text-xl font-bold text-foreground mb-3">{val.title}</h4>
                  <p className="text-muted text-sm leading-relaxed">{val.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </HomeShell>
  );
}
