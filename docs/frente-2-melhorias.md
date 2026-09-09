# Frente 2 — Melhorias e modificações notáveis

**Objetivo:** o site parecer e se comportar como produto cuidado — em PT e EN,
dark e light, usável de teclado e no celular.

Régua de acessibilidade e microinterações:
[Web Interface Guidelines](https://interfaces.rauno.me/). Aplicar o que muda um
site institucional; guardar regras de form/editor para a Frente 3.

Features cobertas: F11–F17.

## 1. Correções visíveis (antes de "feature") — F11, F12, F17

Bugs que já degradam a experiência hoje:

- **Menu mobile ≠ desktop:** mobile aponta para `/timeline` e `/map` (não
  existem) e **não** tem Projects/Team; ícones sem nome acessível.
- **Hero de `/projects`** usa o texto de About da home.
- **Logo do Header** é `<a href=".">` em vez do `<Link>` do Next.
- **404 em PT**, resto do site em EN.
- **`ThemeProvider` duplicado**; paths mortos no `tsconfig`.
- **Footer:** `alt="Tailwind CSS Logo"` (é o logo da TAIL).
- **`font-thin`** no seletor de ciclo — a régua pede peso ≥ 400.
- **Featured dummy** escondido no código (decisão fica na Frente 1, F10).

Regra de ouro: o menu é **um só conceito** em duas renderizações. Toda entrada
nova (ex.: Blog) entra nos dois ao mesmo tempo.

## 2. Tema claro / escuro / system — F13, F14

O visual TAIL segue dark por default. Light precisa **existir**: hoje `:root`
e `.dark` no `globals.css` têm as mesmas cores, então o toggle não muda nada.

- Definir tokens light de verdade (fundo off-white, texto escuro; ciano
  `#20c5fe` nos dois temas).
- Ligar `attribute="class"` no `next-themes` (hoje comentado) e
  `disableTransitionOnChange` — a própria régua do Rauno recomenda não animar
  a troca de tema.
- Toggle no Header **e** no menu mobile.
- Acabar com hex hardcoded: `text-white/80`, `bg-[#0a0a0a]`, dialog de projeto
  `bg-[#121212]` → tokens semânticos.
- Favicon SVG com `prefers-color-scheme`.
- Respeitar `prefers-reduced-motion`.
- Sem flash de tema errado no load (script inline do `next-themes`).

## 3. Idiomas: pt-BR + en-US — F15

A liga é brasileira e o site é inglês-first. **Default: pt-BR**, inglês
secundário.

- `next-intl` com prefixo de locale (`/pt/...`, `/en/...`).
- Seletor de idioma no Header (e mobile).
- `<html lang>` acompanha o locale.

| Tipo de texto | Onde vive |
|---|---|
| Chrome (nav, "Presidência", filtros, botões) | arquivos de mensagem PT/EN |
| Copy institucional (home, about, team) | JSON por locale, ou as mesmas messages |
| Nomes de pessoas | iguais nos dois |
| Descrições de projeto | hoje em PT; v1 serve PT nos dois idiomas; traduzir depois se valer |
| Posts (Frente 3) | um arquivo por locale, ou campo `locale` no post |

Não traduzir o nome "TAIL". Não traduzir as 39 descrições de projeto no dia 1.

## 4. Acessibilidade — F16

### Nível institucional (agora)

- Skip link para o conteúdo principal.
- Um `<h1>` por página (hoje o logo é `h1` em todas).
- Ícone sem texto → nome acessível (menu, Instagram, tema, idioma).
- Foco visível com sombra, não `outline` cru.
- Hover só em `@media (hover: hover)` — toque não "pisca".
- Itens do menu inferior sem zona morta (padding, não gap).
- Label de verdade no `<select>` de ciclo.
- Busca de projetos com fonte ≥ 16px (já está perto).
- Contraste: `neutral-400` sobre `#121212` é candidato a falha WCAG — revisar.
- `alt` honesto em todas as imagens.
- `::selection` na cor da marca; `font-smoothing` + `optimizeLegibility`.
- Animação de UI ≤ 200ms; scale de clique ~0,96 (hoje há vários
  `duration-300` e `scale-90`).

### Guardado para o editor de post (Frente 3)

Campo dentro de `<form>`; `required` nativo; erro no campo e não só toast;
botão de publicar desabilita após submit; toggle rascunho/publicado imediato;
sem tooltip em botão desabilitado.

## Aceite da frente

- As 4 rotas atuais funcionam em desktop e em ~375px.
- Menu mobile e desktop têm o mesmo conjunto de itens; nenhuma rota morta.
- light / dark / system sem flash.
- pt-BR default, en-US disponível, no chrome e na copy institucional.
- Lighthouse a11y alto o bastante para não constranger (meta: ≥ 95 — ver DevOps).
- 0 hex hardcoded de cor de tema nos componentes.
