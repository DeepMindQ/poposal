import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Achala UAE — Executive Proposal Walkthrough",
  description:
    "UAE GTM, Sales & Revenue Generation — 180-day onsite sales consulting programme. Executive proposal walkthrough prepared for Achala IT Solutions management review. Private & Confidential.",
  keywords: ["Achala", "UAE GTM", "executive proposal", "sales consulting", "management discussion"],
  authors: [{ name: "Ravi Shanker Pisupati" }],
  icons: { icon: "/achala-logo.png" },
  openGraph: {
    title: "Achala UAE — Executive Proposal Walkthrough",
    description: "180-day onsite sales consulting programme — for management review",
    siteName: "Achala IT Solutions",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
