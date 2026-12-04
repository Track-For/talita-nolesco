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
  title: "Psicóloga Online: Ansiedade, Depressão e Autoestima | Talita Nolasco",
  description:
    "Psicoterapia online em português para ansiedade, depressão, relacionamentos e autoestima, no Brasil e no exterior. Atendimento individual, em grupo e supervisão clínica para psicólogos recém-formados com Talita F. Nolasco.",
  language: "pt-BR",
  locale: "pt_BR",
  url: readSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  googleVerification: process.env.GOOGLE_SITE_VERIFICATION?.trim(),
};

export const homeUrl = site.url ? `${site.url}/` : undefined;

export const allowIndexing =
  process.env.NODE_ENV === "production" &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production") &&
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" &&
  Boolean(homeUrl);
