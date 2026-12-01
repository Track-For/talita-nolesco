import { faq } from "@/data/faq";
import { socialLinks } from "@/data/socials";
import { visibleServices } from "@/data/services";
import { talita } from "@/data/talita";

/** Domínio oficial. Sem ele, canonical, sitemap e URLs absolutas ficam desligados. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

/** Só libera indexação quando a Talita aprovar o conteúdo e o domínio estiver definido. */
export const allowIndexing =
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" && Boolean(siteUrl);

export const seo = {
  title: "Psicóloga para Brasileiras no Exterior | Talita Nolasco",
  description:
    "Psicoterapia online em português para mulheres brasileiras que moram fora do Brasil. Atendimento individual e em grupo com a psicóloga Talita F. Nolasco.",
  keywords: [
    "psicóloga brasileira online",
    "psicóloga para brasileiras no exterior",
    "terapia online em português",
    "psicoterapia para brasileiros que moram fora",
    "terapia para expatriadas",
    "psicóloga online em português",
    "psicoterapia online para mulheres",
  ],
};

const abs = (path: string) => (siteUrl ? `${siteUrl}${path}` : undefined);

export function buildJsonLd() {
  const personId = abs("/#talita") ?? "#talita";
  const serviceId = abs("/#atendimento") ?? "#atendimento";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": abs("/#website") ?? "#website",
        url: abs("/"),
        name: talita.name,
        inLanguage: "pt-BR",
        publisher: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: talita.name,
        jobTitle: "Psicóloga",
        description:
          "Psicóloga brasileira que atende online, em português, mulheres que moram fora do Brasil.",
        url: abs("/"),
        image: abs("/opengraph-image"),
        email: `mailto:${talita.contact.email}`,
        telephone: talita.contact.displayPhone,
        knowsLanguage: "pt-BR",
        nationality: { "@type": "Country", name: "Brasil" },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Universidade Católica de Santos",
        },
        knowsAbout: [
          "Psicoterapia online",
          "Logoterapia e Análise Existencial",
          "Saúde mental de brasileiras no exterior",
          "Adaptação cultural e imigração",
        ],
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "Registro profissional",
          name: `CRP ${talita.crp.value}`,
          recognizedBy: {
            "@type": "Organization",
            name: "Conselho Regional de Psicologia de São Paulo (CRP-06)",
          },
        },
        sameAs: socialLinks.map((link) => link.href),
      },
      {
        "@type": "ProfessionalService",
        "@id": serviceId,
        name: `${talita.name} · Psicoterapia online`,
        description: seo.description,
        url: abs("/"),
        image: abs("/opengraph-image"),
        telephone: talita.contact.displayPhone,
        email: talita.contact.email,
        founder: { "@id": personId },
        availableLanguage: { "@type": "Language", name: "Português", alternateName: "pt-BR" },
        areaServed: [
          { "@type": "Country", name: "Brasil" },
          { "@type": "Place", name: "Brasileiras que moram no exterior (atendimento online)" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Modalidades de atendimento online",
          itemListElement: visibleServices.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: `${service.summary}. ${service.detail}`,
              serviceType: "Psicoterapia online",
              provider: { "@id": personId },
            },
          })),
        },
        sameAs: socialLinks.map((link) => link.href),
      },
      {
        "@type": "FAQPage",
        "@id": abs("/#duvidas") ?? "#duvidas",
        inLanguage: "pt-BR",
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: `${item.answer}.` },
        })),
      },
    ],
  };
}
