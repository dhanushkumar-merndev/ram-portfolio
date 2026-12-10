import type { Metadata, Viewport } from "next";
import { Italiana, DM_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import WhatsAppFab from "@/components/site/WhatsAppFab";
import JsonLd from "@/components/site/JsonLd";
import { site, siteUrl } from "@/lib/site";

const italiana = Italiana({ variable: "--font-italiana", subsets: ["latin"], weight: "400" });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "interio_by_ram | Interior Designer in Bengaluru & Trivandrum",
    template: "%s | interio_by_ram",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.designer }],
  creator: site.designer,
  keywords: [
    "interior designer Bengaluru",
    "interior designer Trivandrum",
    "interior design studio",
    "residential interior design",
    "commercial interior design",
    "3D visualisation",
    "space planning",
    "Ramanath A.R.",
    "interio_by_ram",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: "interio_by_ram | Interior Design Studio",
    description: "Spaces shaped around the way you live. Independent interior design studio in Bengaluru & Trivandrum.",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false },
  category: "design",
};

export const viewport: Viewport = {
  themeColor: "#171715",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${italiana.variable} ${dmSans.variable} antialiased`}>
      <body className="is-loading">
        <JsonLd />
        <SmoothScroll>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-gold focus:px-4 focus:py-2 focus:text-ink">
            Skip to content
          </a>
          <Preloader />
          <Nav />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppFab />
        </SmoothScroll>
      </body>
    </html>
  );
}
