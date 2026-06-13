"use client";

import { FOREX_PAIRS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const TICKER_PAIRS = FOREX_PAIRS.slice(0, 6);

interface HeaderTickerProps {
  className?: string;
}

export function HeaderTicker({ className }: HeaderTickerProps) {
  return (
    <div className={cn("overflow-hidden border-t border-primary/15", className)}>
      <div className="flex items-center gap-6 px-6 py-1.5 lg:px-8">
        <span className="flex shrink-0 items-center gap-1.5 text-[10px] font-medium uppercase tracking-widest text-accent">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          Live
        </span>
        <div className="flex min-w-0 flex-1 items-center gap-6 overflow-x-auto scrollbar-none">
          {TICKER_PAIRS.map((item) => (
            <div
              key={item.pair}
              className="flex shrink-0 items-center gap-2 text-xs"
            >
              <span className="font-medium text-foreground/80">{item.pair}</span>
              <span className="font-mono text-muted">{item.price}</span>
              <span
                className={cn(
                  "font-mono font-medium",
                  item.change.startsWith("+") ? "text-accent" : "text-red-400",
                )}
              >
                {item.change}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
