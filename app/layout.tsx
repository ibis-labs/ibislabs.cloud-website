import type { Metadata, Viewport } from "next";
import { Orbitron, Inter } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import "./globals.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const viewport: Viewport = {
  themeColor: "#000000",
};

export const metadata: Metadata = {
  title: "Ibis Labs LLC | HOA Governance, Lean Accounting & Zero-Knowledge Software",
  description:
    "Purpose-built governance, accounting, and zero-knowledge cloud platforms by Ibis Labs LLC — creators of Heron HOA, Kingfisher, Thoth's Notebook, and Trainer Notebook Pro.",
  metadataBase: new URL("https://ibislabs.cloud"),
  icons: {
    icon: [
      { url: "/thoth-icon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/thoth-icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/thoth-icon-32x32.png",
    apple: "/thoth-icon-192x192.png",
  },
  openGraph: {
    title: "Ibis Labs LLC | Heron HOA & Kingfisher Cloud Platforms",
    description:
      "Calm HOA governance (Heron HOA), lean double-entry accounting (Kingfisher), and zero-knowledge productivity platforms engineered on Google Cloud.",
    url: "https://ibislabs.cloud",
    siteName: "Ibis Labs LLC",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ibis Labs LLC | Heron HOA & Kingfisher Cloud Platforms",
    description:
      "Calm HOA governance (Heron HOA), lean double-entry accounting (Kingfisher), and zero-knowledge productivity platforms engineered on Google Cloud.",
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${inter.variable}`}>
      <body className="font-sans antialiased bg-black text-white">
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
