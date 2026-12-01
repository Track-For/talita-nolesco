import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { allowIndexing, seo, siteUrl } from "@/lib/seo";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } } : {}),
  title: seo.title,
  description: seo.description,
  applicationName: "Talita F. Nolasco",
  authors: [{ name: "Talita F. Nolasco" }],
  keywords: seo.keywords,
  openGraph: {
    title: seo.title,
    description: seo.description,
    siteName: "Talita F. Nolasco",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
  },
  robots: allowIndexing
    ? { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 }
    : { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html className={`${manrope.variable} ${cormorant.variable}`} lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
