import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://krafthire.com'), // Replace with actual domain later
  title: {
    default: "KraftHire | Premium Staffing & Recruitment",
    template: "%s | KraftHire"
  },
  description: "Human-first staffing and recruitment agency operating across India and the Gulf. We connect top companies with pre-vetted professionals.",
  keywords: ["recruitment", "staffing", "jobs", "hiring", "India", "Gulf", "Middle East", "headhunting", "talent acquisition"],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://krafthire.com",
    title: "KraftHire | Premium Staffing & Recruitment",
    description: "Human-first staffing and recruitment agency operating across India and the Gulf.",
    siteName: "KraftHire",
  },
  twitter: {
    card: "summary_large_image",
    title: "KraftHire | Premium Staffing & Recruitment",
    description: "Human-first staffing and recruitment agency operating across India and the Gulf.",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable}`}>
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground selection:bg-accent-teal selection:text-white">
        <Nav />
        <main className="flex-1 flex flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
