"use client";

import { CinematicBackground } from "@/components/background/CinematicBackground";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import type { ReactNode } from "react";

export function HomeShell({ children }: { children: ReactNode }) {
  return (
    <>
      <CinematicBackground />
      <div className="relative z-10">{children}</div>
      <FloatingWhatsApp />
    </>
  );
}
