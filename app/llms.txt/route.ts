import { faq } from "@/data/faq";
import { socialLinks } from "@/data/socials";
import { visibleServices } from "@/data/services";
import { talita } from "@/data/talita";
import { seo, siteUrl } from "@/lib/seo";

export function GET() {
  const base = siteUrl ?? "";
  const body = `# ${talita.name} · Psicóloga para brasileiras no exterior

> ${seo.description}

${talita.name} é psicóloga brasileira (CRP ${talita.crp.value}, Conselho Regional de Psicologia de São Paulo), formada pela Universidade Católica de Santos, com experiência no CAPS e na facilitação de grupos e estudos em Logoterapia e Análise Existencial. Atende online, em português, mulheres brasileiras que vivem fora do Brasil. O horário é combinado de acordo com o fuso do país onde a paciente mora.

## Para quem é
- Brasileiras que moram no exterior e querem fazer terapia em português
- Saudade, adaptação a outro país, solidão, ansiedade, sobrecarga
- Mudanças nas relações: casal, maternidade e vínculos com quem ficou no Brasil

## Modalidades
${visibleServices.map((s) => `- ${s.title}: ${s.summary}. ${s.features.join("; ")}.`).join("\n")}

## Perguntas frequentes
${faq.map((f) => `### ${f.question}\n${f.answer}.`).join("\n\n")}

## Contato
- WhatsApp: ${talita.contact.displayPhone} (https://wa.me/${talita.contact.whatsappNumber})
- E-mail: ${talita.contact.email}
- Agenda online: ${talita.contact.schedulingHref}
${socialLinks.map((s) => `- ${s.label}: ${s.href}`).join("\n")}

## Páginas
- [Início](${base}/): apresentação, abordagem, modalidades, dúvidas e contato
- [Privacidade](${base}/privacidade): como os dados são tratados no site

Observação: a psicoterapia online não substitui atendimento de emergência. Em crise ou risco, procure o serviço de emergência do país onde você está.
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
