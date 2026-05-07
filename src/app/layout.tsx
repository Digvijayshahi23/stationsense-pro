import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Providers } from "@/components/providers";
import { AIAssistant } from "@/components/ai-assistant";
import { SOSButton } from "@/components/sos-button";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "StationSense | India's Smartest Railway Companion",
  description:
    "AI-powered railway intelligence for 8,000+ Indian stations. Real-time train status, station facilities, accessibility guidance, crowd intelligence, and smart travel assistance.",
  keywords: [
    "Indian Railways",
    "station intelligence",
    "train status",
    "IRCTC",
    "railway station",
    "platform info",
    "accessibility",
    "crowd data",
  ],
  authors: [{ name: "Team StationSense" }],
  openGraph: {
    title: "StationSense | India's Smartest Railway Companion",
    description: "AI-powered railway intelligence for 8,000+ Indian stations.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdfbf7" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0a09" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col bg-[#fdfbf7] dark:bg-[#0c0a09] text-stone-900 dark:text-stone-50 antialiased"
        suppressHydrationWarning
      >
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <AIAssistant />
          <SOSButton />
        </Providers>
      </body>
    </html>
  );
}
