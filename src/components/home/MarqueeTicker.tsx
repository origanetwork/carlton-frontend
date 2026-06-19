"use client";

import { motion } from "framer-motion";
import { FOREX_PAIRS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function MarqueeTicker() {
  const items = [...FOREX_PAIRS, ...FOREX_PAIRS];

  return (
    <>
      <div className="relative flex flex-col gap-6 overflow-hidden border-y border-primary/20 bg-surface/60 py-8 backdrop-blur-md">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-background to-transparent" />

        {/* Top Row */}
        <div className="flex animate-marquee whitespace-nowrap">
          {items.map((item, i) => (
            <div
              key={`row1-${item.pair}-${i}`}
              className="mx-12 flex items-center gap-4 text-2xl sm:text-3xl"
            >
              <span className="font-medium text-foreground">{item.pair}</span>
              <span className="font-mono text-muted">{item.price}</span>
              <span
                className={cn(
                  "font-mono text-xl font-medium sm:text-2xl",
                  item.change.startsWith("+") ? "text-accent" : "text-red-400",
                )}
              >
                {item.change}
              </span>
              <span className="text-primary/40">|</span>
            </div>
          ))}
        </div>

        {/* Bottom Row */}
        <div className="flex animate-marquee whitespace-nowrap [animation-direction:reverse]">
          {[...items].reverse().map((item, i) => (
            <div
              key={`row2-${item.pair}-${i}`}
              className="mx-12 flex items-center gap-4 text-2xl sm:text-3xl"
            >
              <span className="font-medium text-foreground">{item.pair}</span>
              <span className="font-mono text-muted">{item.price}</span>
              <span
                className={cn(
                  "font-mono text-xl font-medium sm:text-2xl",
                  item.change.startsWith("+") ? "text-accent" : "text-red-400",
                )}
              >
                {item.change}
              </span>
              <span className="text-primary/40">|</span>
            </div>
          ))}
        </div>
      </div>
      <div className="w-full overflow-hidden py-16 sm:py-24">
        <div className="w-full overflow-x-auto scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden px-6 md:px-12 lg:px-20">
          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex w-max md:w-full flex-row pb-4 justify-between gap-12 font-display text-6xl font-bold tracking-tight sm:text-7xl md:overflow-visible md:pb-0 md:gap-0 lg:text-[6rem] xl:text-[8.5rem]"
          >
          <motion.span 
            variants={{
              hidden: { opacity: 0, x: -80 },
              visible: { opacity: 1, x: 0 }
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-foreground/40 transition-colors duration-300 hover:text-foreground "
          >
            Think.
          </motion.span>
          <motion.span 
            variants={{
              hidden: { opacity: 0, scale: 0.75 },
              visible: { opacity: 1, scale: 1 }
            }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.25 }}
            className="group relative text-foreground/40 transition-colors duration-300 hover:text-transparent"
          >
            <span className="absolute inset-0 bg-linear-to-r from-primary-light to-primary-bright bg-clip-text text-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              Trade.
            </span>
            Trade.
          </motion.span>
          <motion.span 
            variants={{
              hidden: { opacity: 0, x: 80 },
              visible: { opacity: 1, x: 0 }
            }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
            className="text-foreground/40 transition-colors duration-300 hover:text-foreground"
          >
            Master.
          </motion.span>
        </motion.h2>
        </div>
      </div>
    </>
  );
}
