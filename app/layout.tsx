import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/footer";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1d232a",
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "onOTT — Discover the Best OTT Movies",
    template: "%s | onOTT",
  },
  description:
    "Discover top-rated, trending, and curated movies across Netflix, Prime Video, Disney+, Hotstar, and more. Browse by language and platform.",
  keywords: ["OTT movies", "streaming movies", "Netflix movies", "Prime Video", "top rated movies", "trending movies", "Indian movies", "Malayalam movies"],
  authors: [{ name: "onOTT" }],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "onOTT",
    title: "onOTT — Discover the Best OTT Movies",
    description: "Discover top-rated, trending, and curated movies across all major OTT platforms.",
  },
  twitter: {
    card: "summary_large_image",
    title: "onOTT — Discover the Best OTT Movies",
    description: "Discover top-rated, trending, and curated movies across all major OTT platforms.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="night">
      <body className={`${geist.variable} antialiased min-h-screen flex flex-col`}>
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
