export type ContentStatus = "confirmado" | "provisorio" | "pendente";

export const talita = {
  name: "Talita F. Nolasco",
  role: "Psicóloga",
  audience: "Mulheres brasileiras que moram no exterior",
  location: "Atendimento online, em português, para quem mora fora do Brasil",
  crp: {
    value: "06/144100",
    status: "confirmado" as ContentStatus,
    note: "Dado publicado no site profissional anterior da Talita.",
  },
  hero: {
    title: "Psicoterapia online para brasileiras no exterior.",
    description:
      "Sou psicóloga brasileira e atendo, em português, mulheres que vivem fora do Brasil. Um espaço de escuta para cuidar das emoções, das relações e das mudanças que chegaram com a vida em outro país",
    status: "provisorio" as ContentStatus,
  },
  about: {
    title: "Minha trajetória é dedicada à escuta e ao cuidado.",
    paragraphs: [
      "Sou formada em Psicologia pela Universidade Católica de Santos e construí minha trajetória profissional em diferentes espaços de cuidado, incluindo minha atuação no CAPS e a facilitação de grupos",
      "Meus estudos em Logoterapia e Análise Existencial ampliam minha prática, atenta à história, aos vínculos, às escolhas e aos sentidos que cada pessoa constrói ao longo da vida",
      "Hoje atendo online brasileiras que moram em outros países. Na terapia, você fala na sua língua, com alguém que conhece as referências de onde você veio, sobre o que é viver longe de casa",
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
    schedulingHref: "https://corpora.bio/psitalitanolascog",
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
      "Ofereço um espaço para você nomear experiências e perceber o que pede atenção, no ritmo que for possível",
  },
  {
    title: "Acolhimento",
    sides: 4,
    description:
      "Acolho dúvidas e emoções sem pressa e sem reduzir a sua experiência a rótulos",
  },
  {
    title: "Compreensão",
    sides: 5,
    description:
      "Em nossa conversa, considero emoções, relações, escolhas e contexto, sem respostas prontas sobre a sua história",
  },
  {
    title: "Elaboração",
    sides: 8,
    description:
      "Construo com você novas formas de nomear e olhar para aquilo que antes parecia difícil de organizar",
  },
  {
    title: "Sentido",
    sides: 24,
    description:
      "Trago perguntas que podem ajudar você a olhar para valores e possibilidades, sem impor uma sequência rígida ao processo",
  },
] as const;

export const journey = [
  {
    title: "Conhecer as modalidades",
    description:
      "Veja as duas formas de atendimento online, em português, e escolha qual delas você quer entender melhor",
  },
  {
    title: "Solicitar informações",
    description:
      "Fale comigo pelo WhatsApp, de qualquer país, para consultar horários e tirar suas dúvidas",
  },
  {
    title: "Alinhar os detalhes",
    description:
      "Combinamos formato, frequência, horário no seu fuso e as demais condições do atendimento",
  },
  {
    title: "Iniciar o acompanhamento",
    description:
      "Depois desse alinhamento, começamos o acompanhamento online, de onde você estiver",
  },
] as const;

