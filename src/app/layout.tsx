import type { Metadata } from "next";
import { Nunito, Quicksand } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { MotionProvider } from "@/components/MotionProvider";
import { SiteHeader } from "@/components/SiteHeader";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const silverMidnight = localFont({
  src: "./fonts/SilverMidnight.otf",
  variable: "--font-silver-midnight",
  weight: "400",
  style: "normal",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "http://localhost:3000")
  ),
  title: {
    default: siteConfig.title,
    template: "%s | caramelatte",
  },
  description: siteConfig.description,
  keywords: [
    "caramelatte",
    "Mela",
    "illustrator",
    "2D animator",
    "character artist",
    "portfolio",
    "Philippines",
    "AMV",
    "fan art",
  ],
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.brandName,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${quicksand.variable} ${silverMidnight.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-cocoa font-sans">
        <MotionProvider>
          <SiteHeader />
          <main className="flex-1 flex flex-col">{children}</main>
        </MotionProvider>
      </body>
    </html>
  );
}
