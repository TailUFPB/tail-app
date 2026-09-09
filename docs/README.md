# Planejamento do site TAIL — visão geral

Primeira entrega da Diretoria de MLOps. Só planejamento, zero código. Este
arquivo lista todas as features e o que cada uma exige. Os detalhes de cada
frente estão em arquivos separados.

Fonte longa original (mapa completo do estado atual, todos os trade-offs):
[`_planejamento-original.md`](./_planejamento-original.md). Os documentos abaixo
são o recorte enxuto e acionável dela.

## Documentos

| Arquivo | Conteúdo |
|---|---|
| [`frente-1-dados.md`](./frente-1-dados.md) | Atualização de dados: pessoas, ciclos, projetos, números, schema, onde os dados moram |
| [`frente-2-melhorias.md`](./frente-2-melhorias.md) | Bugs visíveis, tema claro/escuro, i18n pt-BR + en-US, acessibilidade |
| [`frente-3-blog.md`](./frente-3-blog.md) | Blog em markdown: posts, tags, autores, rascunhos, arquitetura de armazenamento |
| [`devops-e-qualidade.md`](./devops-e-qualidade.md) | CI/CD, testes, validação de dados, preview deploys, interseção com MLOps |

## Todas as features, em uma tabela

| # | Feature | Frente | Precisa de |
|---|---|---|---|
| F1 | Gestão atual (ciclo 2026-1) visível e correta | 1 | Editar `tail-data`, rodar sync |
| F2 | Campo `role`/diretoria nas pessoas | 1 | Extensão de schema + UI do `WhoCard` |
| F3 | Ciclos descobertos por pasta (sem hardcode) | 1 | Refactor do loader da página Team |
| F4 | Fotos canônicas (fim de Drive/CDN que expira) | 1 | Migrar imagens para `tail-data/images` (GitHub raw) |
| F5 | Links de pessoas = só perfil, e clicáveis | 1 | Limpeza de dados + `WhoCard` usar `link` |
| F6 | Higiene das 39 linhas de projeto | 1 | Trabalho de conteúdo (links, 2 capas) |
| F7 | Censo de projetos 2025 e 2026 | 1 | Levantamento da gestão (não está no código) |
| F8 | Campos novos de projeto (autores, diretoria, ciclo, tipo de link) | 1 | Extensão de schema do CSV/JSON |
| F9 | Números honestos (stats, fellows) | 1 | Revisão de conteúdo |
| F10 | Decisão sobre "featured projects" (usar de verdade ou remover) | 1 | Decisão de produto |
| F11 | Correção do menu mobile (rotas mortas, falta Projects/Team) | 2 | Bug fix |
| F12 | Hero de `/projects` com texto próprio | 2 | Bug fix (copy) |
| F13 | Tema claro real + toggle no Header e mobile | 2 | Tokens de cor light, ligar `next-themes` |
| F14 | Tema system + sem flash na troca | 2 | Config `next-themes` |
| F15 | i18n pt-BR (default) + en-US, seletor de idioma | 2 | `next-intl`, extração de strings |
| F16 | Acessibilidade nível institucional (skip link, h1, foco, contraste, alt) | 2 | Aplicar régua [Web Interface Guidelines](https://interfaces.rauno.me/) |
| F17 | Fim dos hex hardcoded / `ThemeProvider` duplicado / paths mortos | 2 | Limpeza técnica |
| F18 | Blog público: `/blog` (lista, filtro por tag/autor) e `/blog/[slug]` | 3 | Rotas novas, card próprio |
| F19 | Posts em markdown com frontmatter (título, data, autores, diretorias, tags, locale, draft) | 3 | Pipeline MDX |
| F20 | Rascunho que sobrevive a F5 | 3 | `localStorage` (sessão) |
| F21 | Estado rascunho/publicado | 3 | Campo `draft` no frontmatter |
| F22 | RSS | 3 | Geração no build |
| F23 | Item Blog nos dois menus (Header + mobile) | 3 | Depende de F11 |
| F24 | Editor no site (`/admin`), 3 modos de escrita | 3 | Fatia posterior; auth mínima + TipTap/Novel |
| F25 | Pipeline de CI (lint, typecheck, build, validação de dados) | DevOps | GitHub Actions |
| F26 | Preview deploy por PR | DevOps | Config do host (Vercel/Netlify) |
| F27 | Testes (unit dos helpers, validação de schema, smoke E2E) | DevOps | Vitest + Playwright |
| F28 | Lint de dados no sync (bloqueia dado sujo antes do deploy) | DevOps + Frente 1 | Script de validação |

## Ordem recomendada

```
Frente 1  (conteúdo + schema + WhoCard + ciclos por pasta)
   +      DevOps F25/F26/F28 em paralelo — barato e protege as três frentes
   v
Frente 2  (tokens de tema, i18n no layout, nav único, a11y)
   v
Frente 3  (blog nasce já themed, em PT/EN, com nav certo; editor por último)
```

- Frente 1 **não** espera i18n.
- Frente 3 espera pelo menos o layout/nav da Frente 2, senão o blog nasce só desktop e só em inglês.
- DevOps começa junto com a Frente 1: quanto antes o CI existir, mais cedo ele pega regressão nas outras frentes.

## Decisões assumidas (o time pode reverter)

1. Pessoas e projetos **continuam em Git** (`tail-data` + CSV/JSON), com schema/lint/ciclos dinâmicos. Não migram para Supabase agora.
2. Idioma default **pt-BR**, inglês secundário.
3. Dark continua o visual principal; light é primeira classe.
4. Blog v1 = **MDX no Git**; editor admin é fatia posterior. Autores/diretorias são crédito, não login.
5. Presidência + diretoria na mesma pessoa é permitido (regra de negócio, não bug de dados).
6. Quais projetos novos (2025/2026) entram é censo da gestão, não do repositório.
7. Supabase entra **só se** a Frente 3 decidir, com clareza, que precisa de "qualquer diretor loga e posta de qualquer PC". Nesse caso ver a seção Supabase da Frente 3.

## Interseção com MLOps / DevOps

O site não tem modelo de ML hoje. A prática que o time exercita agora é a base
que MLOps compartilha com DevOps:

- **Dados versionados com contrato** (`tail-data`) — mesmo princípio de um feature store: schema explícito, validação na entrada, histórico.
- **Pipeline de ingestão testável** (`sync-data`) — hoje copia arquivos; vira um passo com validação, relatório e falha explícita. É o embrião de um pipeline de dados.
- **CI que valida artefato antes de publicar** — lint de dados + build. Equivalente a barrar um dataset ou modelo ruim antes do deploy.
- **Preview por PR** — ambiente efêmero por mudança, igual ao que se quer para avaliar um modelo candidato.
- **Observabilidade** — Lighthouse/erros no site hoje; métricas de modelo depois.

Detalhes em [`devops-e-qualidade.md`](./devops-e-qualidade.md).
