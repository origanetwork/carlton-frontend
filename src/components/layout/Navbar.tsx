"use client";

import Image from "next/image";
import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { NAV_LINKS } from "@/lib/constants";
import { useLeadModal } from "@/context/LeadModalContext";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();
  const { openLeadModal } = useLeadModal();

  // Sync auth status on mount
  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem('token'));
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5">
        <motion.nav
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
          className="mx-auto flex h-22 max-w-5xl items-center justify-between rounded-full border border-primary/25 bg-black/55 px-4 shadow-[0_8px_40px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:h-24 sm:px-6 lg:max-w-6xl lg:px-8"
        >
          <Link href="/" className="flex shrink-0 items-center">
            <div className="relative h-10 w-28 sm:w-32 bg-white rounded-xl p-2 shadow-sm">
              <Image
                src="/assets/logo.png"
                alt="Carlton Trading Academy"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>

          <div className="hidden items-center gap-2 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-5 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-primary/15 hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={isLoggedIn ? "/dashboard" : "/login"}
              className="flex items-center justify-center rounded-full border border-primary/30 px-5 py-2.5 text-sm font-semibold text-foreground transition-all hover:border-accent hover:text-accent hover:shadow-[0_0_15px_rgba(60,184,196,0.2)]"
            >
              {isLoggedIn ? "Dashboard" : "Sign In"}
            </Link>
            <button
              onClick={openLeadModal}
              className="hidden rounded-full bg-linear-to-r from-primary-light to-primary-bright px-7 py-3 text-sm font-semibold text-black transition-shadow hover:shadow-[0_0_24px_rgba(60,184,196,0.4)] sm:block cursor-pointer"
            >
              Enroll Now
            </button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-primary/30 text-foreground md:hidden"
              aria-label="Menu"
            >
              <HiOutlineMenuAlt3 className="h-5 w-5" />
            </button>
          </div>
        </motion.nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 flex flex-col items-center justify-center gap-8 bg-black/95 backdrop-blur-2xl md:hidden"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-white transition-colors hover:bg-primary/20"
              aria-label="Close"
            >
              <HiX className="h-6 w-6" />
            </button>
            {NAV_LINKS.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-2xl font-semibold text-foreground block"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                openLeadModal();
              }}
              className="rounded-full bg-linear-to-r from-primary-light to-primary-bright px-8 py-3 font-semibold text-black cursor-pointer text-center"
            >
              Enroll Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
