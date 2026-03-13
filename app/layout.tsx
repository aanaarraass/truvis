import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-head",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://truvistech.com"
  ),
  title: {
    default: "TruVis Tech — Trusted Technology Partner | GCC · Europe · USA · Africa",
    template: "%s | TruVis Tech",
  },
  description:
    "TruVis Tech is a full-cycle technology partner delivering custom software, AI, mobile apps, web platforms and advisory across GCC, Europe, USA and Africa.",
  keywords: [
    "technology consulting",
    "software development",
    "AI solutions",
    "mobile apps",
    "UAE technology",
    "GCC tech partner",
    "digital transformation",
    "TruVis Tech",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://truvistech.com",
    siteName: "TruVis Tech",
    title: "TruVis Tech — Trusted Technology Partner",
    description:
      "Full-cycle technology partner delivering custom software, AI, mobile apps and advisory across GCC, Europe, USA and Africa.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "TruVis Tech — Trusted Technology Partner",
    description:
      "Full-cycle technology partner for growth-focused organisations across GCC, Europe, USA and Africa.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
