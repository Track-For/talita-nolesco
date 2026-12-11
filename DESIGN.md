# Design do site de Talita F. Nolasco

O conceito “Entre sentir e florescer” orienta o site de psicoterapia online para brasileiras que vivem no exterior. A direção visual combina composição editorial, retratos reais e transições cinematográficas. O agendamento deve ser fácil de encontrar desde a abertura.

## Cores

Use os tokens de `app/globals.css` para aplicar a paleta. A proporção é aproximada: 70% de neutros claros e névoa (`#dde3e8`), 20% de ameixa e 10% de dourado (`#eaaa00`). Priorize contraste e legibilidade: o dourado puro só aparece em detalhes decorativos ou como texto sobre o roxo; textos pequenos sobre fundo claro usam `--gold-ink`.

| Papel | Token | Cor |
| --- | --- | --- |
| Fundo principal | `--ivory` | `#f7f5f1` |
| Superfície clara | `--paper` | `#fbfaf8` |
| Texto principal | `--ink` | `#292633` |
| Texto secundário | `--ink-muted` | `#5c5765` |
| Ação principal | `--plum` | `#4e4568` |
| Seções escuras | `--plum-deep` | `#342f48` |
| Superfície de apoio | `--mist` | `#dde3e8` |
| Apoio suave | `--mist-soft` | `#e9edf0` |
| Acento | `--gold` | `#eaaa00` |
| Texto de destaque e foco visível | `--gold-ink` | `#7a5800` |

## Tipografia e composição

- Use Cormorant Garamond nos títulos e Manrope nos textos, navegação e controles. As duas famílias são carregadas em `app/layout.tsx`.
- Use `.section-frame` para alinhar novas seções às margens responsivas do site. Alterne áreas de leitura em marfim com seções em ameixa nos momentos de transição da narrativa.
- Priorize os retratos reais da Talita. Preserve o rosto no enquadramento e ajuste o recorte para telas estreitas. Use texto alternativo nas imagens informativas.
- Mantenha títulos e chamadas em português. Use rótulos que descrevam a ação, como “Agendar atendimento”, e evite urgência promocional.

## Componentes e interação

- Reaproveite as variantes de `ShineLink` (`components/ui/ShineLink.tsx`). No hover e no foco, um gradiente gira no anel do botão e volta à posição inicial ao sair (hook `useShineSpin`); com movimento reduzido ele fica parado. Use a ação preenchida como chamada principal, o link de texto para navegação de apoio e a variante clara nas seções escuras.
- Mantenha foco visível e alvos interativos de pelo menos 44 px. Preserve a semântica nativa de links, botões e do acordeão de perguntas frequentes.
- Use movimento para marcar transições e revelar retratos com moderação. Mantenha o conteúdo legível e navegável com movimento reduzido. Empilhe os capítulos do reel em telas de até 900 px ou quando a preferência por movimento reduzido estiver ativa.

## Fontes da direção visual

A [análise da Anthropic no Awesome DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/anthropic/DESIGN.md), feita por getdesign.md, serviu de referência para a combinação de superfícies quentes, títulos serifados e controles discretos. A paleta, as fontes e os componentes deste guia vêm da implementação do site e das decisões registradas em [DECISOES.md](DECISOES.md).
