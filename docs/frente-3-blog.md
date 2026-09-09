# Frente 3 — Blog

**Objetivo:** membros da TAIL publicarem posts com cara de artigo (markdown),
com tags, um ou mais autores, e rascunho que sobrevive a F5 — sem que o único
caminho seja "editar arquivo no Git".

Features cobertas: F18–F24.

**Pré-requisito:** o layout/nav e o i18n da Frente 2. Senão o blog nasce só
desktop e só em inglês.

## 1. O que um post tem — F19

Frontmatter:

- `title`, `date`, `cover` (opcional)
- `tags` (assunto)
- `authors` (lista de nomes)
- `directorates` (opcional — "voz da Presidência", "Diretoria de MLOps"; metadado, coexiste com autores pessoa)
- `locale` (`pt` | `en`)
- `draft` (`true` | `false`)
- corpo em markdown / MDX

Fora da v1, de propósito: comentários, likes, newsletter, página-perfil de
autor. O nome do autor pode linkar para o LinkedIn que já está em `tail-data`.

## 2. Quem posta — decisão de produto

Separado de "onde o post é guardado".

| Modelo | Como funciona | Preço |
|---|---|---|
| Admin publica | Alguém da gestão cola o markdown / usa o editor e publica em nome de quem escreveu | Gargalo na gestão |
| Diretoria como voz | Post marcado com diretoria; sem conta por pessoa | Não cobre artigo pessoal |
| Pessoa como atribuição | `authors: [...]` sem login | Não prova que foi a pessoa |
| Pessoa/diretoria com login | Conta, RLS, cada um entra e posta | Auth, onboarding a cada gestão, contas órfãs |

**Recomendação v1: atribuição, não identidade.** Post tem `authors[]` e
`directorates[]` escolhidos de uma lista (gestão atual + nomes livres). Quem
aperta publicar é admin/editor. Login por membro é upgrade, não lançamento.
Isso atende as três ideias originais (perfil de diretoria, perfil individual,
admin cola) sem construir os perfis de verdade.

## 3. Arquitetura de armazenamento

Quatro opções. Resumo dos trade-offs:

| Critério | 1. Git MDX | 2. Git + editor `/admin` | 3. Supabase posts | 4. Híbrido |
|---|---|---|---|---|
| Encaixa no que o site é hoje | Melhor | Bom | Pior | Médio |
| Markdown canônico / revisão por PR | Nativo | Nativo (PR na saída) | Precisa exportar | Depende |
| Rascunho sobrevive a F5 | Só branch | `localStorage` | Servidor | `localStorage` ou servidor |
| Rascunho multi-device | Branch Git | Não | Sim | Só se post no banco |
| Login por diretoria/pessoa | Não | Gate único admin | Sim | Gate admin, ou sim no lado banco |
| Operação para time de 5 | Mínima | Baixa | Média/alta | Média |
| Risco quando a gestão muda | Baixo | Baixo (um secret) | Alto (contas, RLS) | Médio |

**Recomendação: começar na 2, fatiada.**

- **Fatia A (é a arquitetura 1):** lista `/blog` + artigo `/blog/[slug]` a
  partir de arquivos MDX em `tail-app/content/blog/` (ou repo `tail-content` no
  espírito do `tail-data`). `draft: true` some da lista pública. Entrega
  F18–F23. Zero infra nova.
- **Fatia B:** o editor no `/admin` (F24). Só depois da Fatia A no ar.

Ir para a **3** só se o time decidir, com clareza, que o valor é "qualquer
diretor loga e posta de qualquer PC" e aceitar operar Auth. A **4** só como
etapa intermediária, nunca como destino (duas fontes de verdade).

## 4. Editor no site — F24 (Fatia B)

Um secret de gestão **ou** GitHub OAuth da org `TailUFPB` (não cadastro de cada
trainee). Rota `/admin/blog`.

Três modos sobre o **mesmo** conteúdo markdown:

1. Fonte markdown + preview ao lado (estilo GitHub).
2. Digita markdown e o bloco já renderiza (estilo Notion).
3. Seleciona texto e aplica negrito/título/lista/link (estilo Docs); o
   armazenamento continua markdown.

Biblioteca típica: TipTap / Novel.

Dois níveis de rascunho, os dois:

- **Sessão (F20):** debounce no `localStorage`, chave por post. F5 não apaga.
  Aviso se o que está no servidor/arquivo divergir. **Não exige banco.**
- **Publicação (F21):** estado `draft`. Visitante não vê; admin vê.

Publicar, na arquitetura 2 = abrir PR no GitHub (mais seguro) ou o admin baixar
o `.mdx`. Multi-device de rascunho **só** com a arquitetura 3.

O fluxo que o time descreveu ("manda o markdown, o líder cola") continua válido
nas três: na 1 cola no arquivo; na 2 cola no editor e publica; na 3 cola no
editor e o banco guarda.

## 5. Superfície pública — F18, F22, F23

- `/blog` — lista, busca, filtro por tag e por autor.
- `/blog/[slug]` — artigo, capa, autores (foto se o nome bater com `tail-data`),
  tags, data.
- RSS em `/blog/rss.xml` (geração no build).
- Item **Blog** no Header **e** no menu mobile (F23 depende de F11).
- `PostCard` atual é de projeto — o blog ganha card próprio. Não reutilizar.

## 6. Se o blog for no Supabase (contingência)

Só relevante se a seção 3 escolher arquitetura 3 ou 4.

1. Decidir se **só o blog** vai ao banco (arq. 4) ou pessoas+projetos também
   (arq. 3 completa). Só blog = menos migração, duas fontes.
2. **Auth:** GitHub da org TailUFPB é o que menos inventa conta. Alternativa:
   magic link no e-mail da liga. Evitar senha compartilhada no longo prazo.
3. **Papéis:** `admin` (publica, edita qualquer um), `editor` (cria rascunho),
   `directorate_slug` opcional como claim. Trainee sem papel não entra.
4. **Tabelas:** `posts` (`id`, `slug`, `title`, `body_md`, `cover_path`,
   `locale`, `status`, `published_at`, `created_by`); `tags`; `post_tags`;
   `post_authors` (FK para `people` se pessoas migraram; senão texto do nome).
5. **RLS:** `select` público onde `status = published`; `insert/update` do
   próprio rascunho; `update status` só admin. Testar "deslogado não vê draft"
   **antes** de abrir o editor.
6. **Storage:** bucket público `blog-covers`; upload só autenticado.
7. **App público:** `select` no server por `slug` + `locale`; ISR/`revalidate`
   para não bater no banco a cada view.
8. **Export opcional:** job que dumpa `published` para MDX no Git — seguro
   psicológico, não obrigatório.
9. **Runbook de gestão:** adicionar admin novo; revogar quem saiu; posts da
   diretoria antiga ficam (crédito histórico não se apaga).

Não há posts para "migrar" — o blog não existe ainda. A migração real, se o
banco cobrir **tudo**, são as 39 linhas de projeto e os JSON de pessoas
(ver Frente 1, seção 7, e `_planejamento-original.md` §2.5).

## Aceite da frente

- `/blog` e `/blog/[slug]` no ar, nos dois locales, nos dois temas.
- Post com múltiplos autores e/ou diretorias renderiza o crédito certo.
- `draft: true` invisível para visitante.
- Blog nos dois menus.
- RSS válido.
- (Fatia B) editor `/admin` com os 3 modos; rascunho de sessão sobrevive a F5.
