"use client";

import { ReactNode, useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { HiHome, HiUser, HiLogout, HiMenu, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";
import { LogoutModal } from "@/components/ui/LogoutModal";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Authentication Check
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
    } else {
      setIsLoading(false);
    }
  }, [router]);

  // Close sidebar on route change for mobile
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [pathname]);

  const navItems = [
    { name: "Home", href: "/dashboard", icon: HiHome },
    { name: "Profile", href: "/dashboard/profile", icon: HiUser },
  ];

  const handleLogout = () => {
    setIsLogoutModalOpen(false);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/");
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-primary-bright">
        <svg className="animate-spin h-8 w-8" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 z-30 lg:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside 
        className={`w-64 border-r border-primary/20 bg-surface-elevated flex flex-col fixed inset-y-0 z-40 transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="p-6 flex items-center justify-center relative">
          <Link href="/" className="inline-block" onClick={() => setIsSidebarOpen(false)}>
            <div className="relative h-10 w-28 bg-white rounded-xl p-2 shadow-[0_0_15px_rgba(60,184,196,0.3)] transition-transform hover:scale-105">
              <Image
                src="/assets/logo.png"
                alt="Carlton Trading Academy"
                fill
                className="object-contain"
              />
            </div>
          </Link>
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden p-2 text-muted hover:text-foreground transition-colors rounded-lg hover:bg-white/5 absolute right-4"
          >
            <HiX className="h-6 w-6" />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link 
                key={item.name} 
                href={item.href} 
                className="block relative"
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 rounded-xl bg-primary/20 border border-primary/30"
                    initial={false}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <div
                  className={`relative flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                    isActive
                      ? "text-primary-bright font-semibold"
                      : "text-foreground/80 font-medium hover:text-foreground hover:bg-surface-elevated/50"
                  }`}
                >
                  <Icon className={`h-5 w-5 ${isActive ? "text-primary-bright" : "text-muted"}`} />
                  {item.name}
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-primary/20">
          <button
            onClick={() => setIsLogoutModalOpen(true)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 font-medium hover:text-red-300 hover:bg-red-500/10 transition-colors"
          >
            <HiLogout className="h-5 w-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen relative overflow-hidden">
        {/* Mobile Header */}
        <header className="lg:hidden flex items-center justify-between p-4 border-b border-primary/20 bg-surface-elevated sticky top-0 z-20">
          <Link href="/" className="inline-block">
            <div className="relative h-8 w-24 bg-white rounded-lg p-1.5 shadow-[0_0_10px_rgba(60,184,196,0.2)]">
              <Image
                src="/assets/logo.png"
                alt="Carlton Trading Academy"
                fill
                className="object-contain"
              />
            </div>
          </Link>
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 rounded-lg bg-primary/10 border border-primary/30 text-primary-bright hover:bg-primary/20 transition-colors shadow-[0_0_10px_rgba(60,184,196,0.15)]"
          >
            <HiMenu className="h-6 w-6" />
          </button>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 md:p-8 lg:p-12 relative">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 h-125 w-125 bg-primary/5 rounded-full blur-[120px] pointer-events-none -z-10" />
          {children}
        </main>
      </div>

      <LogoutModal 
        isOpen={isLogoutModalOpen} 
        onClose={() => setIsLogoutModalOpen(false)} 
        onConfirm={handleLogout} 
      />
    </div>
  );
}
