"use client";

import { motion } from "framer-motion";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface HeaderNavProps {
  activeSection: string;
}

export function HeaderNav({ activeSection }: HeaderNavProps) {
  return (
    <nav className="hidden items-center gap-1 lg:flex">
      {NAV_LINKS.map((link, i) => {
        const sectionId = link.href.replace("#", "");
        const isActive = activeSection === sectionId;

        return (
          <motion.a
            key={link.href}
            href={link.href}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05 }}
            className={cn(
              "relative rounded-lg px-4 py-2 text-sm font-medium transition-colors",
              isActive
                ? "text-accent"
                : "text-muted hover:text-foreground",
            )}
          >
            {isActive && (
              <motion.span
                layoutId="nav-active"
                className="absolute inset-0 rounded-lg border border-primary/40 bg-primary/10"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative z-10">{link.label}</span>
          </motion.a>
        );
      })}
    </nav>
  );
}
