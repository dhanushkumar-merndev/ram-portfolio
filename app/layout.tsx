import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "interio_by_ram — Interior Design Studio · Bengaluru & Trivandrum",
  description:
    "interio_by_ram is the independent interior design studio of Ramanath A.R. — functional, personalised and timeless residential and commercial interiors in Bengaluru and Trivandrum.",
  openGraph: {
    title: "interio_by_ram — Interior Design Studio",
    description: "Spaces shaped around the way you live.",
    images: ["/logo.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#04211e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable} antialiased`}>
      <body className="is-loading">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
