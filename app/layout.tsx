import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import {
  SEO_TITLE,
  SEO_DESCRIPTION,
  SEO_OG_IMAGE,
  PRODUCT_NAME,
} from "@/lib/config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  openGraph: {
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    type: "website",
    images: [
      {
        url: SEO_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${PRODUCT_NAME} — Hackathon Operating System`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [SEO_OG_IMAGE],
  },
  metadataBase: new URL("https://hackedv1.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}
    >
      <body className="bg-zinc-950 text-white antialiased">{children}</body>
    </html>
  );
}
