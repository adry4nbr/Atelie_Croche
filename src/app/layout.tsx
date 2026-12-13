import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { WHATSAPP_NUMBER } from "@/data/catalog";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://alcir-artecroche.vercel.app"
).replace(/\/$/, "");
const title = "alcir arte.crochê | Peças de crochê feitas à mão";
const description =
  "Peças de crochê autorais, feitas à mão e sob encomenda. Escolha a sua e peça pelo WhatsApp.";
const ogImage = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "alcir arte.crochê — Pontos que contam histórias",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: "alcir arte.crochê",
  description,
  url: siteUrl,
  image: `${siteUrl}/og-image.jpg`,
  telephone: `+${WHATSAPP_NUMBER}`,
  areaServed: [
    "Camaragibe, PE",
    "Região Metropolitana do Recife, PE",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Camaragibe",
    addressRegion: "PE",
    addressCountry: "BR",
  },
  sameAs: ["https://www.instagram.com/alcir.artecroche"],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "alcir arte.crochê",
    locale: "pt_BR",
    type: "website",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF5F5",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <body className="bg-bg-primary font-sans text-text-primary antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
