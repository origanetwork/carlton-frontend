import { motion, AnimatePresence } from "framer-motion";
import { HiExclamation, HiLogout } from "react-icons/hi";
import { useEffect } from "react";

interface LogoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function LogoutModal({ isOpen, onClose, onConfirm }: LogoutModalProps) {
  // Prevent scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
              className="relative w-full max-w-md overflow-hidden rounded-3xl border border-primary/20 bg-surface-elevated shadow-2xl pointer-events-auto"
            >
              {/* Subtle top glow */}
              <div className="absolute top-0 left-0 w-full h-32 bg-linear-to-b from-red-500/10 to-transparent pointer-events-none" />

              <div className="relative p-6 sm:p-8">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10 border border-red-500/20 shadow-[0_0_20px_rgba(239,68,68,0.2)]">
                  <HiLogout className="h-8 w-8 text-red-500" />
                </div>

                <div className="text-center">
                  <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                    Ready to leave?
                  </h3>
                  <p className="text-foreground/80 font-medium text-sm leading-relaxed mb-8">
                    Are you sure you want to log out of your dashboard? You'll need to sign in again to access your courses.
                  </p>
                </div>

                <div className="flex flex-col-reverse sm:flex-row gap-3">
                  <button
                    onClick={onClose}
                    className="flex-1 rounded-xl bg-surface/50 border border-primary/10 px-4 py-3 text-sm font-bold text-foreground/80 hover:bg-surface hover:text-foreground transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={onConfirm}
                    className="flex-1 rounded-xl bg-red-500/90 hover:bg-red-500 px-4 py-3 text-sm font-bold text-white shadow-[0_0_15px_rgba(239,68,68,0.3)] transition-all hover:shadow-[0_0_25px_rgba(239,68,68,0.5)] hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Yes, Log out
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
