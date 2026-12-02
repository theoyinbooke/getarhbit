import type { Metadata } from "next";
import { Newsreader } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const description =
  "Arhbit is a habit tracker for building good habits and breaking hard ones, with partners who keep you honest. On iPhone and Android.";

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
    <html lang="en" className={newsreader.variable}>
      <body>{children}</body>
    </html>
  );
}
