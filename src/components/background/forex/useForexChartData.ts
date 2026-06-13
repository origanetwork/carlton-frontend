import { useMemo } from "react";

export interface CandleData {
  open: number;
  close: number;
  high: number;
  low: number;
  bullish: boolean;
}

function generateCandles(count: number, seed = 1): CandleData[] {
  const candles: CandleData[] = [];
  let price = 1.08;

  for (let i = 0; i < count; i++) {
    const volatility = 0.004 + Math.sin(i * 0.3 + seed) * 0.002;
    const drift = 0.0008 + Math.sin(i * 0.15) * 0.0003;
    const open = price;
    const change = (Math.sin(i * 0.7 + seed * 2) + Math.cos(i * 0.4)) * volatility + drift;
    const close = open + change;
    const high = Math.max(open, close) + Math.random() * volatility * 0.6;
    const low = Math.min(open, close) - Math.random() * volatility * 0.6;
    price = close;
    candles.push({
      open,
      close,
      high,
      low,
      bullish: close >= open,
    });
  }

  return candles;
}

export const FOREX_PAIRS_3D = [
  { id: "EURUSD", label: "EUR/USD", price: "1.0847", change: "+0.12%" },
  { id: "GBPUSD", label: "GBP/USD", price: "1.2634", change: "-0.08%" },
  { id: "XAUUSD", label: "XAU/USD", price: "2,341.50", change: "+0.67%" },
] as const;

export function useForexChartData(pairIndex = 0, count = 28) {
  return useMemo(
    () => generateCandles(count, pairIndex + 1),
    [pairIndex, count],
  );
}
