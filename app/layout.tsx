import type { Metadata, Viewport } from "next";
import { Inter, Syncopate } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/lib/lenis-provider";
import LoadingOverlay from "@/components/LoadingOverlay";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const syncopate = Syncopate({
  variable: "--font-syncopate",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  colorScheme: "light dark",
};

export const metadata: Metadata = {
  title: "ELESPA HEV | India's Next Mobility",
  description: "Building India's intelligent hybrid mobility platform for a smarter, cleaner and more connected tomorrow.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png", sizes: "32x32" },
    ],
    shortcut: "/favicon.ico",
    apple: "/favicon.png",
  },
  other: {
    "color-scheme": "light dark",
    "supported-color-schemes": "light dark",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${syncopate.variable} antialiased`}>
      <body className="min-h-full flex flex-col">
        <LoadingOverlay />
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
