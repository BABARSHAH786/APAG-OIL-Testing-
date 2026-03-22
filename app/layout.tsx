import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { BookmarkProvider } from "@/contexts/BookmarkContext";
import ClientProviders from "@/components/ClientProviders";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Oil Testing Methods Guide - Complete Laboratory Testing Procedures",
  description: "Comprehensive guide to oil testing methods including Peroxide Value, Iodine Value, Phosphatide tests, and all essential formulas for quality control laboratories.",
  keywords: ["oil testing", "laboratory methods", "peroxide value", "iodine value", "quality control", "oil analysis", "testing formulas"],
  authors: [{ name: "Oil Testing Guide" }],
  openGraph: {
    title: "Oil Testing Methods Guide",
    description: "Complete resource for oil testing procedures and formulas",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
        <ThemeProvider>
          <BookmarkProvider>
            <ClientProviders>
              {children}
            </ClientProviders>
            <Footer />
          </BookmarkProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
