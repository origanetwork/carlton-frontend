"use client";

import { AnimatePresence, motion } from "framer-motion";
import { HiX } from "react-icons/hi";
import { NAV_LINKS } from "@/lib/constants";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { HeaderTicker } from "./HeaderTicker";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 bg-background/95 backdrop-blur-2xl md:hidden"
        >
          <div className="flex h-full flex-col">
            <div className="flex justify-end p-4">
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-border"
                aria-label="Close menu"
              >
                <HiX className="h-5 w-5" />
              </button>
            </div>

            <HeaderTicker />

            <div className="flex flex-1 flex-col items-center justify-center gap-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  onClick={onClose}
                  className="font-display text-2xl font-semibold text-foreground"
                >
                  {link.label}
                </motion.a>
              ))}
              <MagneticButton
                variant="primary"
                href="#cta"
                onClick={onClose}
                className="mt-4"
              >
                Start Learning
              </MagneticButton>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
