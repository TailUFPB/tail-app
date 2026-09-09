# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Visitante externo (primário).** Qualquer pessoa que chega sem saber o que é a TAIL: estudante da UFPB avaliando entrar, professor ou laboratório avaliando parceria, curioso vindo de uma indicação ou do Instagram. Job: entender rapidamente o que a liga é, o que ela produz, e quem está por trás.

**Membro e comunidade TAIL (secundário).** Já conhece a liga. Job: acompanhar o que está sendo publicado no HEAD e encontrar o registro do próprio trabalho.

**Admin do HEAD (operacional).** Contas do GitHub explicitamente aprovadas pelo owner. Job: escrever, agendar, publicar e revisar artigos numa área separada (`/admin`).

## Product Purpose

Apresentar a TAIL — Liga de Tecnologia e Inteligência Artificial da UFPB — a quem não a conhece, mostrar o que ela produz, e hospedar o HEAD, sua publicação editorial. Sucesso: o visitante entende o que é a TAIL, consegue ver os projetos, e a comunidade tem onde ler e publicar.

## Positioning

Liga estudantil de IA sem fins lucrativos, dirigida por estudantes, ligada ao laboratório ARIA da UFPB em João Pessoa, ativa desde 2020. Não é agência nem startup: o trabalho é acadêmico e aberto, feito por alunos de qualquer curso.

## Operating Context

- Dados do time são espelhados do repositório `TailUFPB/tail-data` para `src/data/` via `npm run sync-data`, preservando os mesmos caminhos (`src/data/<ciclo>/presidence.json`, `directors.json`, `images/`).
- A liga se organiza em **ciclos** semestrais (`2024-2`, `2025`, `2026-1`), cada um com presidência e diretorias próprias. O histórico de ciclos é parte do registro, não descartável.
- Projetos vivem em `src/data/projects.csv` (~40 linhas), com tipo, status de conclusão, ano, descrição e imagem hospedada no Google Drive.

## Capabilities and Constraints

- Next.js 14 App Router, React, Tailwind, TypeScript. Interface bilíngue EN/PT via `src/common/i18n/dictionaries.ts` e `LanguageProvider`.
- Rotas públicas: `/`, `/projects`, `/team`, `/blog` (HEAD), `/blog/[slug]`. Área privada: `/admin`.
- A home destaca uma seleção de projetos como parte da narrativa de entrada (`FeaturedProjects`), lendo do mesmo catálogo de `/projects`.
- Seletor de idioma PT/EN está em produção, não é mais planejado.
- HEAD: leitura pública sem conta; publicação restrita a admins aprovados individualmente. Pertencer à organização no GitHub não concede acesso. Sem contas de leitor, comentários ou reações.
- Posts suportam edições vinculadas em inglês e português, editadas e publicadas independentemente. Tradução é manual.
- Projetos e HEAD permanecem catálogos separados; artigos podem linkar para projetos.
- **Indeciso:** onde e como eventos e apresentações entram no site (ver Evidence).

## Brand Commitments

- Nome da liga: **TAIL** (Technology, Artificial Intelligence and Learning). Publicação: **HEAD by TAIL**, rótulo de navegação **HEAD**.
- Voz do HEAD: "Ideas, out loud." / "Curiosity is a team sport. Built by students. Open to everyone."
- **Folha de marca é vinculante** (fornecida pelo owner, 2026-09-08). Ela é a autoridade; onde o código atual divergir, o código está errado:
  - Display: **Montserrat Bold**. Corpo: **Poppins Regular**.
  - Azuis: **`#70ccff`** e **`#2cd0f1`**. O `#20c5fe` hoje no `head.css` é deriva, não decisão.
  - Fundo **preto**, com gradientes e glow radial azul como material explícito da marca — não fundo chapado.
  - Marca: **grafo de nós** em silhueta de cauda (nós como quadrados arredondados, arestas finas, gradiente claro→profundo). Existe em versão azul e em contorno branco. Hoje só existe como `public/tail.png` (200×200).
  - **Pill de ciclo** (`2026.2`): componente já desenhado — pill totalmente arredondado, preenchimento azul, texto bold. É o mecanismo dos ciclos semestrais tornado visível.
  - Lockup: `TAIL` + "Technology and Artificial Intelligence League" em duas linhas ao lado.
- Composição e estrutura de página **não são vinculantes** e estão abertas, desde que dentro da folha acima.
- Instagram `@tailufpb` é o único canal social confirmado.

## Evidence on Hand

- **Reais:** 41 projetos em `src/data/projects.csv`; ciclos de time 2023-1 a 2026-1 em `src/data/`; fotos de membros em `src/data/images/`; professores, fundadores e Estudar Fellows em JSON; métricas em `src/data/stats.json` (1000+ inscrições históricas, 220+ membros, 45+ projetos); conquistas declaradas (liga do CI-UFPB, primeira liga de IA da Paraíba e do Nordeste).
- **Reais mas sem lugar no site:** eventos e apresentações — hackathons, palestras, TAIL Day (existe a foto `bg-tail-day-2025`). Datas, registros e imagens ainda não foram fornecidos ao projeto.
- **Não existe, não inventar:** processo formal de inscrição/seleção publicável, catálogo de aulas ou cursos, lista de publicações acadêmicas, depoimentos, patrocinadores, parceiros.

## Product Principles

1. **Explicar antes de impressionar.** O visitante primário não sabe o que é uma liga estudantil de IA; a home responde isso antes de qualquer prova social.
2. **Só mostrar o que existe.** Nenhuma seção, contador ou página é criada para conteúdo que a liga ainda não tem.
3. **O arquivo é permanente.** Projetos e ciclos de time acumulam; nada é descartado quando sai de cartaz.
4. **HEAD tem identidade própria dentro da casa da TAIL.** Editorial e distinto, mas nunca um segundo site.
5. **Bilíngue de verdade.** Toda superfície pública funciona em EN e PT; conteúdo pode existir em um idioma só, e isso é rotulado, não escondido.

## Accessibility & Inclusion

- Público real inclui estudantes de todos os cursos, não apenas computação: linguagem sem jargão desnecessário nas superfícies de entrada.
- Mídia no HEAD nunca toca automaticamente; legendas e transcrições são suportadas.
