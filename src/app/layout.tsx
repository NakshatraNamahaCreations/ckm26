import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { FloatingActions } from "@/components/FloatingActions";
import { SplashScreen } from "@/components/SplashScreen";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "CKM Exports and Imports — Premium Indian Commodities, Worldwide",
    template: "%s · CKM Exports and Imports",
  },
  description:
    "CKM Exports and Imports is a trusted Indian export house dealing in tea, coffee, spices, rubber, marine and agri products. Direct sourcing, full compliance, global delivery.",
  keywords: [
    "CKM Exports",
    "Indian exporter",
    "tea exporter India",
    "coffee exporter India",
    "spices exporter",
    "marine products India",
    "rubber exporter",
    "coir exporter",
    "APEDA",
    "MPEDA",
    "Spices Board",
    "Tea Board of India",
  ],
  authors: [{ name: "CKM Exports and Imports" }],
  openGraph: {
    title: "CKM Exports and Imports — Premium Indian Commodities, Worldwide",
    description:
      "Tea, coffee, spices, rubber, marine and agri products — sourced from India, delivered to 25+ countries.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "CKM Exports and Imports",
    description:
      "Tea, coffee, spices, rubber, marine and agri products — sourced from India, delivered worldwide.",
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
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <SplashScreen />
        {children}
        <FloatingActions />
      </body>
    </html>
  );
}
