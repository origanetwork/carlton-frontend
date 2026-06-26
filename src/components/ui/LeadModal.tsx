"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { HiX, HiCheckCircle } from "react-icons/hi";
import { createLead } from "@/services/leadService";

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LeadModal({ isOpen, onClose }: LeadModalProps) {
  const [fullname, setFullname] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await createLead({ fullname, phone, email });
      setIsSubmitted(true);
      setFullname("");
      setPhone("");
      setEmail("");
    } catch (error) {
      console.error("Error submitting application:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    onClose();
    // Reset submission state after modal animation finishes
    setTimeout(() => {
      setIsSubmitted(false);
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-primary/30 bg-surface-elevated/90 p-8 shadow-2xl backdrop-blur-xl"
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute right-5 top-5 rounded-full bg-white/5 p-1.5 text-muted transition-colors hover:bg-white/10 hover:text-foreground"
            >
              <HiX className="h-5 w-5" />
            </button>

            {/* Logo Wrapper */}
            <div className="flex justify-center mb-6">
              <div className="relative h-12 w-32 bg-white rounded-xl p-2 shadow-sm">
                <Image
                  src="/assets/logo.png"
                  alt="Carlton Trading Academy"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            {!isSubmitted ? (
              <>
                <div className="text-center mb-8">
                  <h3 className="font-display text-2xl font-bold text-foreground">
                    Request Enrollment
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    Submit your details and our academy advisor will contact you within 24 hours.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="fullname" className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="fullname"
                      required
                      value={fullname}
                      onChange={(e) => setFullname(e.target.value)}
                      placeholder="John Doe"
                      className="block w-full rounded-xl border border-primary/25 bg-background/50 px-4 py-3 text-sm text-foreground placeholder:text-muted/50 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="block w-full rounded-xl border border-primary/25 bg-background/50 px-4 py-3 text-sm text-foreground placeholder:text-muted/50 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@example.com"
                      className="block w-full rounded-xl border border-primary/25 bg-background/50 px-4 py-3 text-sm text-foreground placeholder:text-muted/50 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="relative flex w-full items-center justify-center rounded-xl bg-linear-to-r from-primary-light to-primary-bright px-8 py-3.5 text-sm font-bold text-black shadow-[0_0_20px_rgba(60,184,196,0.3)] transition-all hover:shadow-[0_0_25px_rgba(60,184,196,0.5)] hover:scale-[1.01] active:scale-[0.99] disabled:opacity-75 disabled:pointer-events-none"
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Submitting...
                      </span>
                    ) : (
                      "Submit Application"
                    )}
                  </button>
                </form>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center text-center py-8"
              >
                <HiCheckCircle className="h-16 w-16 text-emerald-400 mb-4" />
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Application Received!
                </h3>
                <p className="mt-3 text-sm text-muted max-w-xs">
                  Thank you for applying. One of our student advisors will call or email you shortly.
                </p>
                <button
                  onClick={handleClose}
                  className="mt-8 rounded-xl bg-white/10 hover:bg-white/15 px-6 py-2.5 text-sm font-semibold text-foreground transition-colors"
                >
                  Close Window
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
