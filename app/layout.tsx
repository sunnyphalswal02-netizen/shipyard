import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shipyard Supply | Good gear for outside",
  description:
    "Thoughtful outdoor essentials for the trails, the shoreline, and everywhere in between.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="site-header">
          <Link className="wordmark" href="/" aria-label="Shipyard Supply home">
            shipyard<span>.</span>
          </Link>
          <nav className="site-nav" aria-label="Main navigation">
            <Link href="/#shop">Shop</Link>
            <Link href="/#about">Our approach</Link>
          </nav>
          <Link className="bag-link" href="/#shop">
            Your bag <span aria-hidden="true">↗</span>
          </Link>
        </header>
        {children}
        <footer className="site-footer" id="about">
          <Link className="wordmark" href="/">
            shipyard<span>.</span>
          </Link>
          <p>Made for the long way around.</p>
          <span>© Shipyard Supply</span>
        </footer>
      </body>
    </html>
  );
}
