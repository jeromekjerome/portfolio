import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Jerome W. Dewald — AI Engineer & Builder",
  description:
    "AI strategist and engineer based in NYC. Building AI-powered tools for legal tech, wellness, and automation.",
  openGraph: {
    title: "Jerome W. Dewald — AI Engineer & Builder",
    description:
      "AI strategist and engineer based in NYC. Building AI-powered tools for legal tech, wellness, and automation.",
    siteName: "Jerome W. Dewald",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full bg-zinc-950 text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
