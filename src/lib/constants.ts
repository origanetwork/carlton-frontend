import {
  HiOutlineAcademicCap,
  HiOutlineChartBar,
  HiOutlineLightningBolt,
  HiOutlineShieldCheck,
} from "react-icons/hi";
import { TbChartCandle, TbTrendingUp, TbWorld } from "react-icons/tb";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "About", href: "/about" },
  { label: "Mentors", href: "/#mentors" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOREX_PAIRS = [
  { pair: "EUR/USD", price: "1.0847", change: "+0.12%" },
  { pair: "GBP/USD", price: "1.2634", change: "-0.08%" },
  { pair: "USD/JPY", price: "149.82", change: "+0.24%" },
  { pair: "AUD/USD", price: "0.6581", change: "+0.05%" },
  { pair: "USD/CHF", price: "0.8812", change: "-0.11%" },
  { pair: "NZD/USD", price: "0.6124", change: "+0.09%" },
  { pair: "EUR/GBP", price: "0.8589", change: "+0.03%" },
  { pair: "XAU/USD", price: "2,341.50", change: "+0.67%" },
] as const;

export const FEATURES = [
  {
    icon: HiOutlineChartBar,
    title: "Live Market Analysis",
    description:
      "Real-time chart breakdowns with institutional-grade technical analysis frameworks.",
  },
  {
    icon: TbChartCandle,
    title: "Candlestick Mastery",
    description:
      "Decode price action patterns used by professional forex traders worldwide.",
  },
  {
    icon: HiOutlineAcademicCap,
    title: "Structured Curriculum",
    description:
      "Progressive learning paths from forex fundamentals to advanced strategies.",
  },
  {
    icon: HiOutlineShieldCheck,
    title: "Risk Management",
    description:
      "Master position sizing, stop-loss placement, and capital preservation rules.",
  },
  {
    icon: TbTrendingUp,
    title: "Strategy Building",
    description:
      "Design, backtest, and refine trading systems with proven methodologies.",
  },
  {
    icon: TbWorld,
    title: "Global Macro Insights",
    description:
      "Understand how central banks, news events, and economics move currency pairs.",
  },
] as const;

export const COURSES = [
  {
    level: "Beginner",
    title: "Forex Foundations",
    lessons: 24,
    duration: "6 weeks",
    rating: 4.9,
    color: "from-primary/25 to-primary/5",
    border: "border-primary/30",
  },
  {
    level: "Intermediate",
    title: "Technical Analysis Pro",
    lessons: 32,
    duration: "8 weeks",
    rating: 4.8,
    color: "from-primary-light/25 to-primary-light/5",
    border: "border-primary-light/30",
  },
  {
    level: "Advanced",
    title: "Institutional Strategies",
    lessons: 28,
    duration: "10 weeks",
    rating: 4.9,
    color: "from-accent/20 to-accent/5",
    border: "border-accent/30",
  },
  {
    level: "Expert",
    title: "Algorithmic Forex",
    lessons: 36,
    duration: "12 weeks",
    rating: 5.0,
    color: "from-primary-bright/20 to-primary-bright/5",
    border: "border-primary-bright/30",
  },
] as const;

export const LEARNING_STEPS = [
  {
    step: "01",
    title: "Market Fundamentals",
    description: "Currency pairs, pips, spreads, and how the forex market operates 24/5.",
  },
  {
    step: "02",
    title: "Chart Reading",
    description: "Candlesticks, support & resistance, trend lines, and key chart patterns.",
  },
  {
    step: "03",
    title: "Indicators & Tools",
    description: "RSI, MACD, moving averages, Fibonacci, and confluence zones.",
  },
  {
    step: "04",
    title: "Trade Execution",
    description: "Entry triggers, stop-loss, take-profit, and trade journaling systems.",
  },
  {
    step: "05",
    title: "Psychology & Discipline",
    description: "Emotional control, consistency, and building a professional trader mindset.",
  },
] as const;

export const STATS = [
  { value: 48000, suffix: "+", label: "Active Learners" },
  { value: 120, suffix: "+", label: "Expert Lessons" },
  { value: 94, suffix: "%", label: "Completion Rate" },
  { value: 4.9, suffix: "", label: "Average Rating", decimals: 1 },
] as const;

export const TESTIMONIALS = [
  {
    name: "Sarah Mitchell",
    role: "Retail Trader",
    quote:
      "The structured curriculum transformed how I read charts. I went from guessing to trading with a clear plan.",
    avatar: "SM",
  },
  {
    name: "James Okonkwo",
    role: "Finance Student",
    quote:
      "Best forex education platform I've used. The live analysis sessions alone are worth the investment.",
    avatar: "JO",
  },
  {
    name: "Elena Vasquez",
    role: "Day Trader",
    quote:
      "Risk management modules changed everything. I finally understand how to protect capital while scaling up.",
    avatar: "EV",
  },
] as const;

export const HERO_STATS = [
  { icon: HiOutlineLightningBolt, label: "Live Sessions Weekly" },
  { icon: TbTrendingUp, label: "Proven Strategies" },
  { icon: HiOutlineAcademicCap, label: "Certified Curriculum" },
] as const;
