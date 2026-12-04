# Pendências antes de publicação

## Reposicionamento após reunião com a Talita (2026-12-04)

- Objetivo do site: captar clientes para atendimento terapêutico individual e em grupo. Temas: ansiedade, depressão, relacionamentos e autoestima. Novo serviço: supervisão clínica para psicólogos recém-formados. Quem mora fora tem seção própria (`#exterior`), com copy na linha da Viviane Barbosa.
- A agenda passou a ser o Google Agenda (`https://calendar.app.google/xyeXcCpe66M8kiPf6`). A página de agendamento do Google mostra os horários no fuso de quem acessa.
- Confirmar com a Talita: a supervisão é individual, em grupo ou as duas? Qual a duração, a frequência e o valor? O link da agenda serve também para a supervisão?
- O site deixou de falar só com mulheres e passou a usar linguagem neutra. Confirmar se o foco em mulheres continua.
- Talita aprovar o novo hero ("Psicoterapia online para ansiedade, depressão e autoestima"), os temas de "Para quem é", a seção do exterior e as novas perguntas do FAQ.

## Novo posicionamento: brasileiras no exterior (2026-11-30)

- (Substituído pela reunião de 2026-12-04) Talita aprovar a copy anterior (hero, "Para quem é", FAQ e CTAs). Versão de revisão no vault da Track For: `copyright/Talita Nolasco/`.
- Confirmar no texto oficial da Resolução CFP 9/2024 as regras para atender quem mora fora do Brasil e se a lei do país da paciente exige algo.
- Confirmar quais são as formas de pagamento para quem mora fora (Pix, Wise, PayPal, cartão internacional)?
- Confirmar se o grupo online é só para brasileiras no exterior. Se for, dizer isso no card do grupo.
- Ligar a indexação: definir `NEXT_PUBLIC_SITE_URL` (domínio oficial) e `NEXT_PUBLIC_ALLOW_INDEXING=true`. Sem essas variáveis, o site continua `noindex` e com o robots bloqueando tudo.
- Tracking (GTM, GA4, consentimento e conversão de WhatsApp) ainda não existe. Próximo passo: `/tracking-gtm`.
- `next build` às vezes avisa de uma vulnerabilidade conhecida no Next 16.4.0. Atualizar o Next numa tarefa separada.

## Aprovação profissional e conteúdo

- Reconfirmar com Talita o CRP `06/144100`, já publicado no site profissional anterior, antes da publicação definitiva.
- Validar a redação proposta para “Sobre Talita”: graduação em Psicologia pela Universidade Católica de Santos, atuação no CAPS, facilitação de grupos e estudos em Logoterapia e Análise Existencial.
- Confirmar se a pós-graduação em Psicologia do Trabalho deve integrar a apresentação profissional e qual é a denominação correta do curso.
- Revisar com Talita todos os textos sobre Logoterapia e Análise Existencial. O protótipo não a apresenta como especialista em uma formação ainda não confirmada como concluída.
- Confirmar se psicoterapia individual online e psicoterapia em grupo online continuam disponíveis.
- Decidir se o novo site também deve divulgar avaliação psicológica, orientação psicológica, plantão psicológico, psicoterapia breve, orientação vocacional e palestras, serviços encontrados no site anterior.
- Confirmar duração, frequência, plataforma, disponibilidade e fluxo real do primeiro contato para cada modalidade divulgada.
- Aprovar hero, manifesto, seção de público, FAQ e CTA final.
- Confirmar autorização e escolha final das fotografias, crops e ordem de uso. Os novos retratos em alta resolução foram gerados a partir das referências existentes e precisam de aprovação explícita da Talita.

## Links e ativos ausentes

- Definir domínio oficial e `NEXT_PUBLIC_SITE_URL` para canonical, sitemap e regras finais de indexação.
- Revisar a página de privacidade com responsável jurídico antes da publicação e incluir dados reais do controlador e canais de contato.
- Fornecer imagem OG aprovada caso seja desejada uma prévia social fotográfica.

## Publicação e conformidade

- Revisar o protótipo conforme Código de Ética, publicidade CFP/CRP, e requisitos de proteção de dados aplicáveis.
- Revisar o texto de transparência e consentimento do formulário antes da publicação. O formulário apenas prepara a mensagem no navegador e não mantém dados no site.
- A seção de depoimentos foi ativada no protótipo conforme solicitado. Antes da publicação definitiva, arquivar a confirmação da Talita e os consentimentos aplicáveis, além da revisão ética/jurídica específica.
- Trocar `robots` de bloqueio para indexação somente depois de conteúdo, domínio, contato, privacidade e metadata estarem aprovados.

## Dependências e segurança

- `npm audit --omit=dev` reportou 7 vulnerabilidades altas transitivas ligadas ao pacote `shadcn` já presente e sua cadeia `fast-glob`/`micromatch`/`braces`/`ts-morph`. O audit completo reportou 9 altas e 0 críticas.
- O reparo automático sugerido exige alteração principal para `shadcn@1.0.0`, com risco de incompatibilidade. Nenhum downgrade ou `--force` foi executado. Revisar a necessidade do CLI em produção e atualizar a cadeia em uma tarefa isolada.
- Rodar novamente lint, typecheck, build e QA visual após qualquer atualização de dependências ou inclusão de links reais.

## Fallbacks deliberados

- Sem preloader: o hero aparece imediatamente e executa uma entrada curta quando motion é permitido.
- Sem displacement no rosto: retratos usam máscara CSS e parallax; o shader fica restrito ao campo abstrato.
- Sem WebGL em reduced-motion ou quando o navegador não oferece suporte: uma composição CSS preserva cor, textura e conteúdo.
- Sem pin horizontal em até 900 px ou reduced-motion: os capítulos viram uma sequência vertical integral.
- O e-book e as redes sociais profissionais usam os endereços fornecidos pela Talita.
- Sem JavaScript: conteúdo, imagens e o CTA direto do WhatsApp continuam presentes; o formulário e os aprimoramentos de movimento dependem de JavaScript.

## Observação de QA

- O controle automatizado usa Chrome local via Playwright porque a superfície de inspeção visual integrada não iniciou no ambiente. Isso não reduziu a cobertura: capturas e métricas estão salvas em `docs/screenshots/`.
- Lighthouse não foi executado nesta rodada. Não há pontuação estimada ou apresentada como medida.
