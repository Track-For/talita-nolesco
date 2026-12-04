import { faq } from "@/data/faq";
import { socialLinks } from "@/data/socials";
import { visibleServices } from "@/data/services";
import { talita } from "@/data/talita";

import { homeUrl, site } from "@/lib/site";

export function buildJsonLd() {
  const id = (fragment: string) => `${homeUrl ?? ""}#${fragment}`;
  const ref = (fragment: string) => ({ "@id": id(fragment) });
  const sameAs = socialLinks.map((link) => link.href);
  const image = homeUrl && new URL("images/optimized/talita-sorrindo.webp", homeUrl).href;
  const language = { "@type": "Language", name: "Português", alternateName: site.language };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        ...ref("site"),
        url: homeUrl,
        name: site.name,
        inLanguage: site.language,
        publisher: ref("consultorio"),
      },
      {
        "@type": "WebPage",
        ...ref("inicio"),
        url: homeUrl,
        name: site.title,
        description: site.description,
        inLanguage: site.language,
        isPartOf: ref("site"),
        about: ref("talita"),
        mainEntity: ref("atendimentos"),
        hasPart: ref("duvidas"),
      },
      {
        "@type": "Person",
        ...ref("talita"),
        name: talita.name,
        jobTitle: talita.role,
        description: talita.hero.description,
        url: homeUrl,
        image,
        knowsLanguage: language,
        knowsAbout: ["Ansiedade", "Depressão", "Relacionamentos", "Autoestima", "Supervisão clínica"],
        worksFor: ref("consultorio"),
        sameAs,
      },
      {
        "@type": "Organization",
        ...ref("consultorio"),
        name: `${talita.name} · Psicoterapia online`,
        url: homeUrl,
        founder: ref("talita"),
        contactPoint: {
          "@type": "ContactPoint",
          telephone: `+${talita.contact.whatsappNumber}`,
          email: talita.contact.email,
          availableLanguage: language,
        },
      },
      {
        "@type": "Service",
        ...ref("atendimentos"),
        name: "Psicoterapia online para ansiedade, depressão, relacionamentos e autoestima",
        description: site.description,
        url: homeUrl && id("atendimentos"),
        serviceType: "Psicoterapia online",
        areaServed: [
          { "@type": "Country", name: "Brasil" },
          { "@type": "Place", name: "Brasileiros no exterior" },
        ],
        provider: ref("consultorio"),
        audience: { "@type": "Audience", audienceType: talita.audience },
        availableChannel: {
          "@type": "ServiceChannel",
          availableLanguage: language,
          serviceUrl: talita.contact.schedulingHref,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Modalidades de atendimento",
          itemListElement: visibleServices.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: `${service.summary}. ${service.detail}.`,
              provider: ref("talita"),
            },
          })),
        },
      },
      {
        "@type": "FAQPage",
        ...ref("duvidas"),
        isPartOf: ref("inicio"),
        inLanguage: site.language,
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
}
