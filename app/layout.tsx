import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { allowIndexing, homeUrl, site } from "@/lib/site";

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
  ...(homeUrl && { metadataBase: new URL(homeUrl), alternates: { canonical: homeUrl } }),
  ...(site.googleVerification && { verification: { google: site.googleVerification } }),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  openGraph: {
    title: site.title,
    description: site.description,
    siteName: site.name,
    locale: site.locale,
    url: homeUrl,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: allowIndexing
    ? { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 }
    : { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html className={`${manrope.variable} ${cormorant.variable}`} lang={site.language}>
      <body>{children}</body>
    </html>
  );
}
