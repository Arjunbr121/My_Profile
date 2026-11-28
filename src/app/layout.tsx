import type { Metadata, Viewport } from "next";
import "./globals.css";
import NeonCursor from "@/components/synth/NeonCursor";
import ScrollProgress from "@/components/synth/ScrollProgress";
import TurboMode from "@/components/synth/TurboMode";
import { profile } from "@/data/profile";

// Fonts load from Google Fonts with a <link> tag (next/font/google trips a
// Turbopack bug with the Unbounded font in Next 16).
const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Mr+Dafoe&family=Outfit:wght@300;400;500;600&family=Unbounded:wght@400;600;800&display=swap";

// EDIT ME: once you have a custom domain, put it here
const siteUrl = "https://my-profile-5qgg.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${profile.name} | ${profile.role}`, template: `%s | ${profile.name}` },
  description: profile.tagline,
  openGraph: {
    title: `${profile.name} | ${profile.role}`,
    description: profile.tagline,
    url: siteUrl,
    siteName: "Arjun FM",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: `${profile.name} | ${profile.role}`, description: profile.tagline },
};

export const viewport: Viewport = { themeColor: "#120626" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONTS_URL} />
      </head>
      <body className="font-body">
        <ScrollProgress />
        <NeonCursor />
        <TurboMode />
        <div className="scanlines" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
