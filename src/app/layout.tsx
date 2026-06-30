import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { LeadModalProvider } from "@/context/LeadModalContext";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Carlton Trading Academy | Premium Forex Education",
  description:
    "Master forex trading with Carlton Trading Academy. Structured courses, live market analysis, and institutional-grade strategies on a premium animated learning platform.",
  keywords: [
    "forex",
    "trading education",
    "Carlton Trading Academy",
    "currency trading",
    "technical analysis",
  ],
  icons: {
    icon: "/logo.webp",
  },
};

import Providers from "./providers";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-background text-foreground antialiased">
        <Providers>
          <LeadModalProvider>
            {children}
          </LeadModalProvider>
        </Providers>
      </body>
    </html>
  );
}
