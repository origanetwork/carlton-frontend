"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

interface ForexPairContextValue {
  pairIndex: number;
  setPairIndex: (index: number) => void;
}

const ForexPairContext = createContext<ForexPairContextValue | null>(null);

export function ForexPairProvider({ children }: { children: ReactNode }) {
  const [pairIndex, setPairIndex] = useState(0);

  return (
    <ForexPairContext.Provider value={{ pairIndex, setPairIndex }}>
      {children}
    </ForexPairContext.Provider>
  );
}

export function useForexPair() {
  const ctx = useContext(ForexPairContext);
  if (!ctx) {
    throw new Error("useForexPair must be used within ForexPairProvider");
  }
  return ctx;
}
