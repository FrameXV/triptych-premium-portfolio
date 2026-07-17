import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const base = new URL(`${protocol}://${host}`);
  const image = new URL("/og.png", base).toString();

  return {
    metadataBase: base,
    title: "Triptych / Three Premium Digital Worlds",
    description: "A curated collection of three premium digital experiences: Aurelis, Kinetic and Atelier NØ3.",
    openGraph: {
      title: "Triptych / Three Premium Digital Worlds",
      description: "Three distinct premium web experiences in one curated collection.",
      type: "website",
      images: [{ url: image, width: 1536, height: 1024, alt: "Triptych — three premium digital worlds" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Triptych / Three Premium Digital Worlds",
      description: "Three distinct premium web experiences in one curated collection.",
      images: [image],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
