# Design System da TAIL

A interface usa Inter, tema escuro e ciano para as ações e a identidade da liga. Para explorar os componentes reais, rode `npm run dev` e acesse [/design-system](http://127.0.0.1:3000/design-system). O guia chama `notFound()` fora de desenvolvimento.

## Como montar uma tela

Use um único `h1`. Escolha a tag pela estrutura do documento e a variante pela hierarquia visual. `MainContainer` controla largura e recuos. `Section` já inclui esse container, por isso o conteúdo interno não precisa de outro `px-*` lateral.

```tsx
import Section from "@/components/comp/Section";
import { Heading, Text } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

<Section contStyle="section-space">
  <Heading as="h1">{title}</Heading>
  <Text variant="large" className="mt-3 text-muted-foreground">
    {description}
  </Text>
  <Card className="mt-8 p-6">
    <Heading as="h2" variant="h5">{project.name}</Heading>
    <Text variant="subtext" className="mt-3">{project.summary}</Text>
    <Button asChild className="mt-6">
      <a href={project.url}>{actionLabel}</a>
    </Button>
  </Card>
</Section>
```

Para um elemento que já possui semântica, aplique a classe diretamente, como `<summary className="type-h5">`. Mantenha os textos públicos nos dicionários PT e EN. Para ações, use `Button`. Para navegação, use links, com `Button asChild` se houver aparência de botão. Evite controles interativos aninhados.

## Onde alterar

| Arquivo | Responsabilidade |
| --- | --- |
| `src/styles/tokens.css` | Canais RGB, raios, controles, largura, sombras, movimento, opacidade e foco |
| `src/styles/typography.css` | Escala, pesos, entrelinha, espaçamento entre letras e cor padrão por função |
| `tailwind.config.ts` | Converte variáveis em utilitários, define aliases e reutiliza as escalas nativas de espaço e breakpoints |
| `src/app/globals.css` | Base, foco, movimento reduzido, campos, containers e diálogos |
| `src/components/ui/` | Primitivos compartilhados, variantes CVA, composição Radix e referências |
| `src/app/head.css` | Marca HEAD, composição editorial e conteúdo Markdown |
| `src/styles/artwork.css` | Ilustrações editoriais e pastas de ciclos |
| `tests/design-system.test.ts` | Proteções de contraste, referências de tokens e classes da interface |

### Cores

Os valores CSS guardam canais separados por espaço. Em JSX prefira `bg-surface`, `border-input` e `text-primary`. Em CSS, use `rgb(var(--primary) / 0.1)` para transparências. O Tailwind aceita também `bg-primary/10`. A classe `dark` continua presente no layout e o tema tem uma única definição em `:root`.

| Token | HEX | Uso |
| --- | --- | --- |
| background | #1B1D1F | Página, fundo de imagens e campos |
| surface | #232628 | Aberturas de página, cards, diálogos e menus. Na Home, só o hero usa este fundo e as demais seções ficam em `background` |
| surface-hover | #2D3033 | Hover e seleção neutra |
| border | #3C4043 | Divisórias decorativas |
| border-strong | #82888E | Contornos necessários para identificar controles |
| foreground | #EEEEEA | Texto de leitura e títulos |
| muted-foreground | #A2A5A7 | Metadados e descrições |
| primary | #20C5FE | Ação principal, links e foco |
| success | #7DD3A7 | Confirmação e conclusão |
| warning | #F2C36B | Espera e atenção |
| destructive | #FF9292 | Erros e ações destrutivas |
| overlay | #000000 | Fundo de diálogo a 75% e sombras |

| Alias | Referência |
| --- | --- |
| card, popover | surface |
| secondary, accent, muted | surface-hover |
| card-foreground, popover-foreground, secondary-foreground, accent-foreground | foreground |
| primary-foreground, destructive-foreground | background |
| input | border-strong |
| info, ring | primary |

Sobre `background`, o contraste do texto principal é 16,11:1, o do texto secundário é 7,56:1 e o do ciano é 9,35:1. Revalide fundos com transparência e fotos separadamente. Garanta que o estado seja identificável também por texto, símbolo ou atributo acessível.

### Capas do HEAD

As capas são grafos no estilo da logo: nós quadrados, conexões e degradê vertical sobre `surface`. Cada área tem uma cor, usada só na ilustração. A fonte é `AREAS`, em `scripts/head_covers.py`. Para gerar as imagens em `public/images/head`, rode `python3 scripts/head_covers.py` (requer pillow, numpy e scipy).

| Área | Chave | Cor |
| --- | --- | --- |
| Linguagem natural | nlp | Azul, o degradê da logo |
| Aprendizado por reforço | rl | Verde |
| Visão computacional | cv | Violeta |
| Bioinformática | bioinfo | Rosa |
| Dados | data | Laranja |
| MLOps | mlops | Vermelho |
| Comunidade | community | Branco |

Para criar uma capa, acrescente o contorno do desenho em `COVERS`. A cor não substitui texto: a categoria continua escrita no artigo, e a imagem precisa de descrição.

### Tipografia

Valores em px equivalentes para uma raiz de 16 px. As medidas reais usam rem. A escala de desktop entra em `lg`. Inter é a família de interface e usa `display: optional`, para que os títulos não troquem de fonte depois da primeira pintura. Código e detalhes gráficos admitem monoespaçada. A cor herdada padrão é `foreground`.

| Classe | Móvel → desktop | Peso | Entrelinha | Letras | Cor | Contexto |
| --- | --- | --- | --- | --- | --- | --- |
| type-display | 40 → 64 | 600 | 1,08 | −0,04em | Herdada | Abertura de artigo |
| type-h1 | 36 → 48 | 600 | 1,12 | −0,04em | Herdada | Título de página |
| type-h2 | 28 → 36 | 600 | 1,20 | −0,03em | Herdada | Seção principal |
| type-h3 | 24 | 600 | 1,25 | −0,03em | Herdada | Subseção, diálogo |
| type-h4 | 20 | 600 | 1,30 | −0,01em | Herdada | Grupo |
| type-h5 | 18 | 600 | 1,40 | −0,01em | Herdada | Card, fase, pergunta |
| type-h6 | 16 | 600 | 1,40 | −0,01em | Herdada | Título compacto |
| type-large | 18 | 400 | 1,65 | Normal | Herdada | Introdução e leitura longa |
| type-body | 16 | 400 | 1,60 | Normal | Herdada | Parágrafo padrão |
| type-small | 14 | 400 | 1,50 | Normal | Herdada | Tabela e item de menu |
| type-subtext | 14 | 400 | 1,50 | Normal | muted-foreground | Descrição compacta |
| type-muted | Herdado | Herdado | Herdada | Herdado | muted-foreground | Atenuar mantendo o tamanho |
| type-label | 14 | 500 | 1,40 | Normal | Herdada | Campo e navegação |
| type-caption | 12 | 400 | 1,50 | Normal | Herdada | Legenda e badge |
| type-helper | 12 | 400 | 1,50 | Normal | muted-foreground | Ajuda e metadados |
| type-error | 14 | 500 | 1,50 | Normal | destructive | Erro de campo |
| type-button | 14 | 500 | 1,40 | Normal | Variante | Ação |
| type-link | Herdado | 500 | Herdada | Herdado | primary | Link em contexto |
| type-eyebrow | 12 | 600 | 1,50 | 0,08em | Herdada | Identificador em caixa alta |

As variáveis `--type-display`, `--type-h1` a `--type-h4`, `--type-large`, `--type-body`, `--type-small` e `--type-caption` alimentam a escala. H5 e H6 reutilizam large e body. `--weight-regular`, `--weight-medium` e `--weight-semibold` correspondem a 400, 500 e 600.

### Layout, forma e estados

| Decisão | Tokens e valores |
| --- | --- |
| Espaçamento | Unidades Tailwind de 4 px. Use 1, 2, 3, 4, 6, 8 e 12 para 4, 8, 12, 16, 24, 32 e 48 px |
| Ritmo | 8 px entre label e campo, 12 entre título e descrição, 24 em cards e grades. `section-space` aplica 64 px verticais e 96 em lg. Na Home, o card de notebooks usa 48 px acima e abaixo e 64 em lg, com o espaço inferior vindo do topo de TAIL Talks |
| Largura | `--container` 1160 px com recuos de 24 e 36 a partir de md. `--reading` 720 px |
| Breakpoints | sm 640, md 768, lg 1024, xl 1280, 2xl 1536. Navegação fixa abaixo de sm, cabeçalho completo a partir de sm |
| Bordas | 1 px para contornos. `--focus-width` 2 px para foco com afastamento de 2 px |
| Raio | none 0, `--radius-sm` 4 em detalhes, md 8 em controles e menus, lg 12 em cards, xl 16 em diálogos, full em avatares e badges |
| Controles | `--control-sm` 36, `--control` 44, `--control-lg` 48 px. Altura mínima permite quebra de linha |
| Elevação | `--shadow-popover` 0 8px 24px preto a 24%. `--shadow-dialog` 0 24px 64px preto a 40%. Cards sem sombra |
| Movimento | `--motion-fast` 150 ms para cor, `--motion-base` 200 ms para diálogos e acordeões, `--motion-slow` 300 ms para transições estruturais. `Button` encolhe para 98% ao ser pressionado, exceto com movimento reduzido |
| Interação | Hover em surface-hover, pressionado com ajuste de opacidade ou ciano, selecionado por aria-current, aria-pressed ou data-state. `--disabled` 50% para desabilitado |
| Ícones | Lucide, normalmente 16 a 20 px em controles e 24 a 32 em destaques. Ações apenas com ícone precisam de nome acessível |

### Componentes e variantes

| Componente | Aplicação |
| --- | --- |
| Heading, Text | `as` define a tag. `variant` seleciona a linha da tabela tipográfica, sem o prefixo `type-` |
| Button | default, secondary, outline, ghost, link, destructive. Tamanhos sm, default, lg e icon. Use `asChild` para links |
| Rolagem horizontal | Classe `scroll-fade` com `data-more-start` e `data-more-end`: esmaece só o lado que tem mais conteúdo |
| Input, Textarea, Select | Classe `field`, texto 16 px, `aria-invalid`, `disabled`, `Label htmlFor` e identificação de ajuda. O select nativo mantém seu comportamento e recebe a mesma seta do `Select`, a 12 px da borda. Ao mudar o fundo dele, use `background-color`, pois `background` apaga a seta |
| Card | default com borda, flat em superfícies e interactive para ação. `cardVariants` aplica a mesma aparência a links. A variante visual exige que o consumidor forneça a interação |
| Badge | default para destaque, secondary e outline para metadados, success, warning e destructive para feedback |
| Dialog, AlertDialog | Overlay e painel comuns. Largura padrão `max-w-lg`, detalhes de projeto `max-w-2xl`, editor largo `max-w-5xl`. Use título e descrição |
| Avatar, AvatarImage | Imagem circular, inicial na ausência de foto. A baleia segue a mesma regra no SVG. O caminho legado `ui/image` reexporta o primitivo Radix |
| Tabs, Switch, DropdownMenu | Estado controlado por Radix. Use rótulos acessíveis. Foco dos itens de menu usa fundo e texto de destaque |
| Form, Toast | FormLabel, FormDescription e FormMessage. Toast default ou destructive, com suporte a ação e fechamento |
| EmptyState, Skeleton | default, search com status, error com alerta. Esqueletos block, text e circle dentro de região ocupada |
| HeroSection, Section, MainContainer | Abertura simples ou com foto, seção com fundo opcional e largura global |
| Navegação, FAQ e sumário | Links derivados de navigation, detalhes nativos na FAQ e Accordion do Radix no artigo |

## Migração e verificação

A auditoria encontrou 35 valores de tamanho no CSS editorial, 19 usos de `!important`, duas definições do tema, cores hexadecimais interpretadas como HSL e variáveis locais do HEAD referenciadas fora de seu escopo. O cinza anterior do rodapé chegava a 2,72:1. A 500 px os dois menus desapareciam. Projetos e Equipe começavam em h2.

A migração centralizou o tema, corrigiu esses casos e substituiu o CSS duplicado de administração, navegação e formulários sem consumidores nas rotas atuais. O CSS editorial passou de 1.736 para 112 linhas. A grade de projetos agora tem uma, duas ou três colunas. O carrossel mede o passo pelos cards renderizados. O foco volta ao projeto selecionado após fechar o diálogo.

**Exceções.** A marca HEAD usa `clamp` próprio. A baleia diferencia equipes por cor. Ilustrações, capas, fundos fotográficos, proporções SVG, máscaras, perspectiva, safe area, posicionamento do indicador de filtros e dimensões calculadas de avatares são específicos da composição. O brilho é reservado à marca. O CSS global usa `!important` somente para garantir a preferência de movimento reduzido diante das animações de utilitários.

**Validação em 12/12/2026.** Build de produção em cópia isolada do projeto, typecheck e lint passaram. `npm run test:head` 14, `test:i18n` 4, `test:selection` 5 e `test:design` 3 passaram. O servidor standalone respondeu 200 para a Home e 404 para o guia. O Next avisou sobre `metadataBase` ausente e a futura remoção de `next lint`.

Na Home, em Projetos, Equipe, Seleção, arquivo HEAD, artigo e guia foram conferidas as larguras de 375, 390, 500, 640, 768, 1024, 1440 e 1920 px. Cada medição registrou um h1, quatro links de navegação visíveis e nenhum excesso de largura no documento. Foram inspecionados exemplos em PT e EN, busca, ordenação e filtros, diálogo por teclado, seleção de ciclo, carrossel, FAQ, filtro do HEAD, âncoras do artigo e estados do guia. As capturas foram usadas para inspeção manual. Não houve comparação automatizada de pixels, auditoria integral com leitores de tela ou simulação de todas as combinações de publicação e inscrições.

### Arquivos impactados

Os caminhos abaixo agrupam as alterações por diretório. Alterações paralelas em dados e imagens dos projetos e no README ficam fora desta lista.

- `.` — `package.json`, `tailwind.config.ts`
- `docs` — `design-system.md`
- `src/app` — `HomeContent.tsx`, `globals.css`, `head.css`, `layout.tsx`, `not-found.tsx`
- `src/app/blog` — `error.tsx`, `loading.tsx`, `page.tsx`
- `src/app/blog/[slug]` — `not-found.tsx`, `page.tsx`
- `src/app/design-system` — `page.tsx`
- `src/app/projects` — `ProjectsPageContent.tsx`
- `src/app/selection` — `SelectionContent.tsx`
- `src/app/team` — `page.tsx`
- `src/common/hooks` — `useCountAnimation.ts`
- `src/common/lib` — `project-image.ts`
- `src/components/blog` — `ProjectCard.tsx`, `ProjectDetailDialog.tsx`, `ProjectImage.tsx`, `ProjectsGrid.tsx`
- `src/components/comp` — `HeaderLink.tsx`, `MainContainer.tsx`, `MainTitle.tsx`
- `src/components/figures` — `AbstractFig.tsx`, `CircleFig.tsx`, `WhaleNetworkGraph.tsx`
- `src/components/head` — `Archive.tsx`, `ArticleView.tsx`, `Contents.tsx`, `EditorDialog.tsx`, `HeadCta.tsx`, `Markdown.tsx`, `Masthead.tsx`, `RelatedPosts.tsx`, `ShareButton.tsx`, `StoryCard.tsx`, `UnderlineFilter.tsx`
- `src/components/layout` — `Footer.tsx`, `Header.tsx`, `MobileMenu.tsx`, `navigation.ts`
- `src/components/selection` — `ApplyPanel.tsx`, `CycleFolder.tsx`, `Faq.tsx`
- `src/components/struct` — `AboutSection.tsx`, `AvatarImage.tsx`, `CycleTeamSection.tsx`, `FellowCard.tsx`, `FellowsSection.tsx`, `HeroSection.tsx`, `MainSection.tsx`, `ProfileCard.tsx`, `StatCard.tsx`, `StatsSection.tsx`, `TailTalkCard.tsx`, `TailTalksSection.tsx`, `ToggleLang.tsx`, `TopicCard.tsx`, `TopicSection.tsx`, `WhoCard.tsx`
- `src/components/ui` — `alert-dialog.tsx`, `background-beams.tsx`, `badge.tsx`, `button.tsx`, `card.tsx`, `dialog.tsx`, `dropdown-menu.tsx`, `empty-state.tsx`, `form.tsx`, `image.tsx`, `input.tsx`, `label.tsx`, `line-title.tsx`, `select.tsx`, `skeleton.tsx`, `switch.tsx`, `tabs.tsx`, `textarea.tsx`, `toast.tsx`, `typography.tsx`
- `src/styles` — `artwork.css`, `tokens.css`, `typography.css`
- `tests` — `design-system.test.ts`
