"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function HeaderBrand() {
  return (
    <motion.a
      href="#"
      className="flex items-center gap-3 shrink-0"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="relative h-10 w-10 shrink-0 rounded-xl border border-primary/30 bg-primary/10 p-1 shadow-[0_0_20px_rgba(32,95,102,0.3)]">
        <Image
          src="/assets/logo.png"
          alt="Carlton Trading Academy"
          fill
          className="object-contain p-0.5"
          priority
        />
      </div>
      <div className="hidden sm:block">
        <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-foreground">
          Carlton
        </span>
        <span className="block text-[9px] uppercase tracking-[0.28em] text-muted">
          Trading Academy
        </span>
      </div>
    </motion.a>
  );
}
