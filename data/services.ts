export type ServiceStatus = "confirmado" | "confirmar";

export type Service = {
  slug: string;
  modality: string;
  title: string;
  summary: string;
  detail: string;
  features: readonly string[];
  status: ServiceStatus;
};

export const visibleServices: Service[] = [
  {
    slug: "individual-online",
    modality: "Atendimento individual",
    title: "Psicoterapia individual online",
    summary: "Um encontro reservado, em português, para falar de você com tempo e atenção.",
    detail:
      "O acompanhamento é construído junto com você, com escuta para suas emoções, suas relações, suas escolhas e tudo o que faz parte da sua história.",
    features: [
      "Ansiedade, depressão, relacionamentos e autoestima",
      "Sessões online, em português, no Brasil ou no exterior",
      "Duração e frequência informadas no contato",
    ],
    status: "confirmado",
  },
  {
    slug: "grupo-online",
    modality: "Atendimento em grupo",
    title: "Psicoterapia em grupo online",
    summary: "Um espaço coletivo de escuta, onde experiências parecidas podem ser compartilhadas.",
    detail:
      "Conduzo os encontros com cuidado, para que as trocas aconteçam respeitando o tempo e a história de cada participante.",
    features: [
      "Encontros coletivos online, em português",
      "Mediação feita por mim",
      "Temas e abertura de turmas sob consulta",
    ],
    status: "confirmado",
  },
  {
    slug: "supervisao-clinica",
    modality: "Para psicólogos",
    title: "Supervisão clínica para recém-formados",
    summary: "Um espaço para você pensar a clínica com mais segurança nos primeiros anos de atendimento.",
    detail:
      "Acompanho psicólogos em início de carreira na discussão de casos, no manejo clínico e nas dúvidas que aparecem quando a prática deixa de ser estágio e passa a ser sua.",
    features: [
      "Encontros online, em português",
      "Discussão de casos e manejo clínico",
      "Formato, frequência e valores informados no contato",
    ],
    status: "confirmado",
  },
];

export const pendingServices: Service[] = [
  "Avaliação psicológica",
  "Orientação psicológica",
  "Plantão psicológico",
  "Psicoterapia breve",
  "Orientação vocacional",
  "Palestras",
].map((title, index) => ({
  slug: `servico-anterior-${index + 1}`,
  modality: "Possibilidade a confirmar",
  title,
  summary: "Serviço encontrado no site anterior.",
  detail: "Não exibir como disponível até confirmação da profissional.",
  features: [],
  status: "confirmar",
}));

