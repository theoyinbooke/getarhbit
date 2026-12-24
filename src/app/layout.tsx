import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#120e1a" },
  ],
};

const description =
  "Arhbit is a habit tracker for building good habits and breaking hard ones, with partners beside you. On iPhone, and coming to Android.";

export const metadata: Metadata = {
  title: "Arhbit — Small steps. Lasting habits.",
  description,
  metadataBase: new URL("https://arhbit.com"),
  openGraph: {
    title: "Arhbit — Small steps. Lasting habits.",
    description,
    url: "https://arhbit.com",
    siteName: "Arhbit",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://arhbit.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Arhbit. Small steps. Lasting habits.",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arhbit — Small steps. Lasting habits.",
    description,
    images: ["https://arhbit.com/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={figtree.variable}>
      <body>{children}</body>
    </html>
  );
}
