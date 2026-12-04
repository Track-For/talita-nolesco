import { faq } from "@/data/faq";
import { socialLinks } from "@/data/socials";
import { visibleServices } from "@/data/services";
import { talita } from "@/data/talita";
import { homeUrl, site } from "@/lib/site";

export function GET() {
  const base = homeUrl ?? "/";
  const body = `# ${talita.name} · Psicóloga online, terapia individual e em grupo

> ${site.description}

${talita.name} é psicóloga (CRP ${talita.crp.value}) e atende online, em português, pessoas no Brasil e brasileiros que vivem no exterior. Também oferece supervisão clínica para psicólogos recém-formados.

## Para quem é
- Ansiedade, depressão, dificuldades nos relacionamentos e autoestima
- Brasileiros que moram fora do Brasil e querem fazer terapia em português: saudade, solidão, não pertencimento e adaptação a outro país. A agenda online mostra os horários no fuso de quem acessa
- Psicólogos recém-formados que buscam supervisão clínica

## Modalidades
${visibleServices.map((s) => `- ${s.title}: ${s.summary}. ${s.features.join("; ")}.`).join("\n")}

## Perguntas frequentes
${faq.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n")}

## Contato
- WhatsApp: ${talita.contact.displayPhone} (https://wa.me/${talita.contact.whatsappNumber})
- E-mail: ${talita.contact.email}
- Agenda online: ${talita.contact.schedulingHref}
${socialLinks.map((s) => `- ${s.label}: ${s.href}`).join("\n")}

## Seções do site
- [Sobre Talita](${base}#sobre): trajetória profissional
- [Abordagem](${base}#abordagem): como Talita trabalha
- [Atendimentos](${base}#atendimentos): psicoterapia individual, em grupo e supervisão clínica
- [Brasileiros no exterior](${base}#exterior): terapia em português para quem mora fora
- [Primeiro contato](${base}#primeiro-contato): etapas para começar
- [Perguntas frequentes](${base}#duvidas): sessões, fuso horário e pagamento
- [Contato](${base}#contato): formulário para iniciar a conversa no WhatsApp

Sobre o processo: a psicoterapia é um acompanhamento construído com cada pessoa, no seu ritmo. Não há promessa de resultado nem prazo definido.

Observação: a psicoterapia online não substitui atendimento de emergência. Em crise ou risco, procure o serviço de emergência de onde você está. No Brasil: SAMU 192 ou CVV 188.
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
