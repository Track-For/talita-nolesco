import type { Metadata } from "next";
import Script from "next/script";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { allowIndexing, homeUrl, site } from "@/lib/site";
import { talita } from "@/data/talita";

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
  ...(homeUrl && {
    metadataBase: new URL(homeUrl),
    alternates: {
      canonical: homeUrl,
      // Uma versão só, em português, para quem está no Brasil e no exterior.
      languages: { "pt-BR": homeUrl, "x-default": homeUrl },
    },
  }),
  ...(site.googleVerification && { verification: { google: site.googleVerification } }),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: homeUrl }],
  creator: site.name,
  category: "Saúde mental",
  formatDetection: { telephone: false, email: false, address: false },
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
      <body>
        <Script id="gtm-init">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          window.dataLayer.push({'gtm.start': Date.now(), event: 'gtm.js'});
        `}</Script>
        <Script src="https://www.googletagmanager.com/gtm.js?id=GTM-PFWTN7R9" />
        {children}
        {talita.contact.href && (
          <a
            aria-label="Falar com Talita pelo WhatsApp"
            className="whatsapp-float"
            href={talita.contact.href}
            rel="noopener noreferrer"
            target="_blank"
          >
            <svg aria-hidden="true" fill="currentColor" height="28" viewBox="0 0 24 24" width="28">
              <path d="M12 2a10 10 0 0 0-8.67 14.98L2 22l5.14-1.31A10 10 0 1 0 12 2Zm0 18.25a8.25 8.25 0 0 1-4.2-1.15l-.3-.18-3.04.78.79-2.96-.2-.31A8.25 8.25 0 1 1 12 20.25Zm4.48-6.2c-.25-.12-1.47-.72-1.7-.8-.22-.09-.39-.13-.55.12-.17.25-.64.8-.78.97-.15.17-.3.19-.54.06-.25-.12-1.05-.38-2-1.23-.74-.66-1.24-1.48-1.38-1.73-.15-.25-.02-.38.1-.51.12-.11.25-.29.38-.43.12-.15.16-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.49-.4-.42-.55-.43h-.47c-.17 0-.44.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.13.16 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.6.19 1.14.17 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.07-.11-.23-.17-.48-.3Z" />
            </svg>
          </a>
        )}
      </body>
    </html>
  );
}
