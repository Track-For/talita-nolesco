import { talita } from "@/data/talita";

function readSiteUrl(value: string | undefined) {
  if (!value) return undefined;

  try {
    const url = new URL(value);
    if (
      url.protocol === "https:" &&
      url.pathname === "/" &&
      !url.search &&
      !url.hash &&
      !url.username &&
      !url.password
    ) {
      return url.origin;
    }
  } catch {
    return undefined;
  }
}

export const site = {
  name: talita.name,
  title: "Talita Nolasco | Psicóloga Online · Terapia Individual e em Grupo",
  description:
    "Psicoterapia online em português, no Brasil e no exterior: escuta para ansiedade, depressão, relações e autoestima. Atendimento individual e em grupo.",
  language: "pt-BR",
  locale: "pt_BR",
  url: readSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  googleVerification: process.env.GOOGLE_SITE_VERIFICATION?.trim(),
};

// Data da última revisão de conteúdo (sitemap e schema). Atualizar quando o texto mudar.
export const siteUpdatedAt = "2026-12-15";

export const homeUrl = site.url ? `${site.url}/` : undefined;

export const allowIndexing =
  process.env.NODE_ENV === "production" &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production") &&
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" &&
  Boolean(homeUrl);
