import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import "../globals.css";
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

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${playfair.variable} h-full`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col bg-[#fdfbf7] dark:bg-[#0c0a09] text-stone-900 dark:text-stone-50 antialiased"
        suppressHydrationWarning
      >
        <NextIntlClientProvider messages={messages}>
          <Providers>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <AIAssistant />
            <SOSButton />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
