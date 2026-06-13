"use client";

import { MagneticButton } from "@/components/ui/MagneticButton";

export function HeaderActions() {
  return (
    <div className="hidden items-center gap-2 md:flex">
      <MagneticButton variant="ghost" className="px-4 text-sm">
        Sign In
      </MagneticButton>
      <MagneticButton variant="primary" href="#cta" className="text-sm">
        Start Learning
      </MagneticButton>
    </div>
  );
}
