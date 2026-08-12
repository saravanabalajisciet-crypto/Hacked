import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import {
  SEO_TITLE,
  SEO_DESCRIPTION,
  SEO_OG_IMAGE,
  PRODUCT_NAME,
  SITE_URL,
  GOOGLE_SITE_VERIFICATION,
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
  // ── Core ──────────────────────────────────────────
  title: {
    default: SEO_TITLE,
    template: `%s | ${PRODUCT_NAME}`,
  },
  description: SEO_DESCRIPTION,
  metadataBase: new URL(SITE_URL),

  // ── Canonical & indexing ──────────────────────────
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // ── Google Search Console verification ────────────
  verification: {
    google: GOOGLE_SITE_VERIFICATION,
  },

  // ── Keywords ──────────────────────────────────────
  keywords: [
    "hackathon",
    "hackathon template",
    "notion template",
    "hackathon operating system",
    "hackathon planner",
    "student hackathon",
    "build hackathon project",
    "HACKED",
    "hackathon system",
    "notion hackathon",
    "hackathon planning",
    "hackathon submission",
    "Saravana Balaji",
  ],

  // ── Authors ───────────────────────────────────────
  authors: [{ name: "Saravana Balaji", url: "https://www.linkedin.com/in/saravana-balaji-s-129a82350" }],
  creator: "Saravana Balaji",
  publisher: PRODUCT_NAME,

  // ── Open Graph ────────────────────────────────────
  openGraph: {
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: SITE_URL,
    siteName: PRODUCT_NAME,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: SEO_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${PRODUCT_NAME} — Hackathon Operating System`,
        type: "image/png",
      },
    ],
  },

  // ── Twitter / X ───────────────────────────────────
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [SEO_OG_IMAGE],
    creator: "@saravanabalaji",
  },

  // ── Icons ─────────────────────────────────────────
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },

  // ── App meta ──────────────────────────────────────
  applicationName: PRODUCT_NAME,
  category: "productivity",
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
