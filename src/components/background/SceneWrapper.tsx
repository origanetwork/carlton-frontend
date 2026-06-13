"use client";

import dynamic from "next/dynamic";

const ForexTradingScene = dynamic(
  () =>
    import("@/components/background/ForexTradingScene").then(
      (mod) => mod.ForexTradingScene,
    ),
  { ssr: false },
);

export function SceneWrapper() {
  return <ForexTradingScene />;
}
