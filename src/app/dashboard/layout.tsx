"use client";

import { ReactNode, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { HiHome, HiUser, HiLogout } from "react-icons/hi";
import { motion } from "framer-motion";
import { LogoutModal } from "@/components/ui/LogoutModal";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "/dashboard", icon: HiHome },
    { name: "Profile", href: "/dashboard/profile", icon: HiUser },
  ];

  const handleLogout = () => {
    setIsLogoutModalOpen(false);
    // Simulate any logout cleanup logic here before routing
    router.push("/login");
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Sidebar */}
      <aside className="w-64 border-r border-primary/20 bg-surface-elevated flex flex-col fixed inset-y-0 z-20">
        <div className="p-6">
          <Link href="/" className="inline-block">
            <div className="relative h-10 w-28 bg-white rounded-xl p-2 shadow-[0_0_15px_rgba(60,184,196,0.3)] transition-transform hover:scale-105">
              <Image
                src="/assets/logo.png"
                alt="Carlton Trading Academy"
                fill
                className="object-contain"
              />
            </div>
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link key={item.name} href={item.href} className="block relative">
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

      {/* Main Content */}
      <main className="flex-1 ml-64 min-h-screen p-8 lg:p-12 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 h-[500px] w-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none -z-10" />
        
        {children}
      </main>

      <LogoutModal 
        isOpen={isLogoutModalOpen} 
        onClose={() => setIsLogoutModalOpen(false)} 
        onConfirm={handleLogout} 
      />
    </div>
  );
}
