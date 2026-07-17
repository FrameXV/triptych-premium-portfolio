import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://framexv.github.io/triptych-premium-portfolio";
const socialImage = `${siteUrl}/og.png`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Triptych / Three Premium Digital Worlds",
  description: "A curated collection of three premium digital experiences: Aurelis, Kinetic and Atelier NØ3.",
  openGraph: {
    title: "Triptych / Three Premium Digital Worlds",
    description: "Three distinct premium web experiences in one curated collection.",
    type: "website",
    url: siteUrl,
    images: [{ url: socialImage, width: 1536, height: 1024, alt: "Triptych — three premium digital worlds" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Triptych / Three Premium Digital Worlds",
    description: "Three distinct premium web experiences in one curated collection.",
    images: [socialImage],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
