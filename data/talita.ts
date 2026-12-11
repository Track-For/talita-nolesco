export type ContentStatus = "confirmado" | "provisorio" | "pendente";

export const talita = {
  name: "Talita F. Nolasco",
  role: "Psicóloga",
  audience:
    "Adultos que buscam psicoterapia online para ansiedade, depressão, relacionamentos e autoestima, no Brasil e no exterior",
  location: "Atendimento online, em português, no Brasil e no exterior",
  crp: {
    value: "06/144100",
    status: "confirmado" as ContentStatus,
    note: "Dado publicado no site profissional anterior da Talita.",
  },
  hero: {
    title: "Psicoterapia online, um espaço para falar de você.",
    paragraphs: [
      "Sou psicóloga e realizo atendimentos online, em português, para quem vive no Brasil ou em qualquer parte do mundo.",
      "Um espaço de escuta e acolhimento, onde você pode falar sobre suas ansiedades, seus desânimos, suas relações e a forma como se enxerga.",
      "Um processo construído junto com você, respeitando sua história e seu tempo. Sem pressa, sem julgamentos e sem fórmulas prontas.",
    ],
    get description() {
      return this.paragraphs.join(" ");
    },
    status: "provisorio" as ContentStatus,
  },
  about: {
    title: "Minha trajetória é dedicada à escuta e ao cuidado.",
    topics: [
      "Psicóloga clínica, com registro no CRP 06/144100",
      "Atendimento online, individual e em grupo",
      "Para quem vive no Brasil e para brasileiros que moram no exterior",
      "Escuta atenta à história, aos vínculos, às escolhas e aos sentidos de cada pessoa",
      "Supervisão clínica para psicólogos recém-formados, no começo da prática",
    ],
    status: "provisorio" as ContentStatus,
  },
  formation: [
    {
      title: "Formação em Psicologia",
      detail: "Universidade Católica de Santos",
      status: "pendente" as ContentStatus,
    },
    {
      title: "Experiência em saúde mental",
      detail: "Atuação no CAPS e facilitação de grupos",
      status: "pendente" as ContentStatus,
    },
    {
      title: "Estudos em Logoterapia",
      detail: "Formação continuada em Logoterapia e Análise Existencial",
      status: "pendente" as ContentStatus,
    },
  ],
  contact: {
    href:
      "https://wa.me/5513991054065?text=Ol%C3%A1%2C%20Talita.%20Gostaria%20de%20receber%20informa%C3%A7%C3%B5es%20sobre%20o%20atendimento." as string | null,
    label: "Solicitar informações sobre o atendimento",
    displayPhone: "+55 13 99105-4065",
    email: "psitalitanolasco@gmail.com",
    whatsappNumber: "5513991054065",
    status: "confirmado" as ContentStatus,
    note: "Contato profissional pelo WhatsApp.",
  },
  guide: {
    title: "Ansiedade, um futuro no meu presente",
    href:
      "https://www.canva.com/design/DAEOojXm0xA/wucx4KArXc9pG7gTmo4u6Q/view?utm_content=DAEOojXm0xA&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=he29b331d63" as string | null,
    status: "confirmado" as ContentStatus,
  },
  resources: {
    temperamentTestHref:
      "https://docs.google.com/spreadsheets/d/18-YqH3hWpu9lw2jwtEU7O5TkTarlNVU59l9juY6ZCF4/edit?gid=0#gid=0",
  },
  testimonials: {
    hasWrittenConsent: true,
  },
} as const;

export const approachConcepts = [
  {
    title: "Escuta",
    sides: 3,
    description:
      "Um espaço para você colocar em palavras o que está vivendo e perceber o que pede atenção, no seu tempo.",
  },
  {
    title: "Acolhimento",
    sides: 4,
    description:
      "Suas dúvidas e emoções são recebidas sem pressa, sem julgamentos e sem rótulos.",
  },
  {
    title: "Compreensão",
    sides: 5,
    description:
      "Olhamos juntos para suas emoções, suas relações, suas escolhas e o contexto em que você vive, sem respostas prontas.",
  },
  {
    title: "Elaboração",
    sides: 8,
    description:
      "Aos poucos, encontramos juntos outras formas de olhar para aquilo que parecia difícil de organizar.",
  },
  {
    title: "Sentido",
    sides: 24,
    description:
      "Com perguntas, ajudo você a olhar para seus valores e suas possibilidades, sem impor um caminho único.",
  },
] as const;

export const journey = [
  {
    title: "Conhecer as modalidades",
    description:
      "Conheça as formas de atendimento online, em português, e veja qual delas faz mais sentido para você.",
  },
  {
    title: "Solicitar informações",
    description:
      "Fale comigo pelo WhatsApp, de qualquer parte do mundo, e tire suas dúvidas sobre o atendimento.",
  },
  {
    title: "Alinhar os detalhes",
    description:
      "Combinamos juntos formato, frequência e pagamento. Após a confirmação do Pix, marcamos um horário no seu fuso.",
  },
  {
    title: "Iniciar o acompanhamento",
    description:
      "Começamos o acompanhamento online, de onde você estiver. O processo é construído sessão a sessão, e podemos conversar sempre sobre como ele está sendo para você.",
  },
] as const;

