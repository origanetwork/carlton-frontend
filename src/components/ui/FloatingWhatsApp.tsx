"use client";

import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

export function FloatingWhatsApp() {
  const whatsappNumber = "917736622061";
  const message = "Hello! I would like to know more about Carlton Trading Academy.";
  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      className="fixed bottom-6 right-6 z-50 md:bottom-8 md:right-8"
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-linear-to-r from-primary-light to-primary-bright text-background shadow-lg shadow-primary/30 transition-transform duration-300 hover:scale-110 hover:shadow-primary/50 sm:h-16 sm:w-16"
        aria-label="Chat on WhatsApp"
      >
        <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-30" style={{ animationDuration: '3s' }} />
        <FaWhatsapp className="relative z-10 h-7 w-7 sm:h-8 sm:w-8" />
        
        {/* Tooltip */}
        <span className="pointer-events-none absolute right-full top-1/2 mr-4 -translate-y-1/2 whitespace-nowrap rounded-lg border border-primary/20 bg-surface-elevated px-4 py-2 text-sm font-medium text-foreground opacity-0 shadow-xl transition-all duration-300 group-hover:opacity-100">
          Chat with us!
        </span>
      </a>
    </motion.div>
  );
}
