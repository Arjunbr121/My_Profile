import type { Metadata, Viewport } from "next";
import "./globals.css";
import { profile } from "@/data/profile";

// Fonts load from Google Fonts with a <link> tag (see "Known issues" in CLAUDE.md).
const FONTS_URL = "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500&family=Newsreader:opsz,wght@6..72,400&display=swap";

// EDIT ME: once you have a custom domain, put it here
const siteUrl = "https://my-profile-5qgg.vercel.app";
const title = `${profile.name}: ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.description,
  openGraph: { title, description: profile.description, url: siteUrl, siteName: profile.name, type: "website" },
  twitter: { card: "summary_large_image", title, description: profile.description },
  other: { "page-type": "service", "site-kind": "other" },
};

export const viewport: Viewport = { themeColor: "#f5f1e7", viewportFit: "cover" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONTS_URL} />
      </head>
      <body>{children}</body>
    </html>
  );
}
