"use client";

import { HomeShell } from "@/components/layout/HomeShell";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { motion } from "framer-motion";
import { HiArrowLeft } from "react-icons/hi";

export default function NotFound() {
  return (
    <HomeShell>
      <Navbar />
      <main className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-24 pb-12 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex flex-col items-center"
        >
          <div className="relative">
            <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[100px]" />
            <h1 className="relative font-display text-[8rem] font-bold leading-none tracking-tighter text-foreground sm:text-[12rem]">
              4<span className="text-gradient-brand">0</span>4
            </h1>
          </div>
          
          <h2 className="mt-6 font-display text-2xl font-bold text-foreground sm:text-4xl">
            Page Not Found
          </h2>
          
          <p className="mt-4 mb-10 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            We couldn't find the page you're looking for. It might have been moved, deleted, or perhaps the URL is incorrect.
          </p>
          
          <MagneticButton href="/" variant="primary" className="px-10 py-4 text-base font-semibold">
            <HiArrowLeft className="mr-2 h-5 w-5" />
            Back to Home
          </MagneticButton>
        </motion.div>
      </main>
      <Footer />
    </HomeShell>
  );
}
