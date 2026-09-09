# DevOps e qualidade — CI/CD, testes, validação de dados

**Objetivo:** as três frentes acontecem sobre uma base que pega regressão
sozinha. É também a parte que dá lastro de MLOps ao trabalho: pipeline de
dados com contrato, CI que barra artefato ruim, ambiente efêmero por mudança.

Features cobertas: F25–F28.

## 0. Estado atual

- Sem `.github/` — **nenhum CI**.
- Sem testes — `package.json` não tem script `test`, não há `*.test.*`.
- `npm run lint` existe (`next lint`), roda só na mão.
- `npm run sync-data` copia arquivos de `tail-data`, sem validar nada.
- Deploy: manual (host não versionado no repo — confirmar com a gestão se é
  Vercel/Netlify/outro).

Tudo greenfield. Vantagem: dá para montar a esteira certa desde o começo.

## 1. CI — pipeline por push e por PR (F25)

GitHub Actions, um workflow `ci.yml`. Jobs, do mais barato ao mais caro:

| Job | O que roda | Falha quando |
|---|---|---|
| `lint` | `next lint` | erro de ESLint |
| `typecheck` | `tsc --noEmit` | erro de tipo |
| `data-validate` | script de validação dos JSON/CSV (ver seção 3) | dado sujo (link de imagem em `link`, capa faltando, `"a"` em `link_proj`, ciclo sem `role`…) |
| `build` | `next build` | build quebra, ou import de dado inexistente |
| `test` | `vitest run` (ver seção 4) | teste vermelho |
| `e2e` (opcional no PR, sempre no main) | Playwright smoke | rota 500, menu com link morto |
| `lighthouse` (só main, ou label) | Lighthouse CI nas 4 rotas | a11y < 95 ou perf < limiar |

Regras:

- `lint`, `typecheck`, `data-validate`, `build`, `test` são **required checks**
  para merge no `main`.
- Cache de `~/.npm` e `.next/cache` por lockfile.
- Node fixado (`.nvmrc`), mesmo do host de deploy.

## 2. CD — deploy e preview (F26)

- **Preview por PR:** cada PR sobe um deploy efêmero com URL própria. Nativo na
  Vercel/Netlify; se o host for outro, um job que faz `next build` + publica em
  um alias por branch. É o análogo de avaliar um modelo candidato em ambiente
  isolado antes de promover.
- **Produção:** merge no `main` → deploy automático, só se todos os checks
  passaram.
- **Rollback:** manter a habilidade de re-apontar produção para o deploy
  anterior (imutável por commit). Documentar o passo no runbook.
- **Secrets:** no host, nunca no repo. Quando/se entrar Supabase:
  `NEXT_PUBLIC_SUPABASE_URL` público, `SERVICE_ROLE` só server-side.

## 3. Validação de dados no sync (F28) — a peça mais "MLOps"

O `sync-data` deixa de só copiar e passa a ser um **passo de pipeline com
contrato de schema**. Roda em dois lugares: local (antes de commitar o sync) e
no CI (`data-validate`).

Regras (ver Frente 1, seção 6):

- **Pessoas:** `name` não vazio; `link` é `http(s)` e **não** casa
  `licdn.com|drive.google.com|\.(jpg|png|webp)`; `picture` só GitHub raw de
  `tail-data` (nunca Drive/CDN).
- **Ciclos:** toda pasta de ciclo tem `presidence.json` e `directors.json`
  válidos; se `role` existe, é de uma lista conhecida.
- **Projetos:** `link` é `http(s)` ou `null` (nunca `"a"` nem `""`); toda linha
  tem `cover`; `ciclo` preenchido e existe como pasta.
- **Stats:** números presentes e plausíveis (não regridem sem PR explicando).
- **Não** é erro: mesma pessoa em `presidence` e `directors`.

Saída:

- **Falha com mensagem específica** (`arquivo:campo` + o quê) — não um dump.
- **Relatório** ao fim: nº de pessoas, ciclos detectados, links nulos, capas
  fora do padrão. Vira artefato do job (comentário no PR é bônus).

Isso é, na prática, um *data contract test* + *schema validation gate*: o mesmo
padrão que barra um dataset malformado antes de treinar/servir um modelo.

## 4. Testes (F27)

Escopo enxuto. Sem framework pesado, sem fixture elaborada.

| Camada | Ferramenta | Cobre |
|---|---|---|
| Unit | Vitest | helpers puros: `project-image.ts` (cascata de fallback), parser do CSV, descoberta de ciclos por pasta, resolução de `authors` → foto |
| Schema | Vitest + Zod | os schemas da seção 3, rodados contra os dados reais do repo (garante que a validação e os dados não divergem) |
| Componente | Vitest + Testing Library | `WhoCard` (usa `link`?), `PostCard` do blog, toggle de tema/idioma |
| E2E smoke | Playwright | as 4 rotas (+ `/blog`) carregam 200; todo link do menu (desktop e mobile) resolve; troca de tema não dá flash; troca de locale muda `<html lang>` |

Prioridade: **schema tests + E2E smoke de links** primeiro — são os que teriam
pego os bugs que já existem hoje (menu mobile com rota morta, `link` que é
imagem). Unit dos helpers em seguida. Componente por último.

Meta de cobertura: nenhuma. Cobrir o que quebra, não perseguir número.

## 5. Higiene de repositório (transversal)

- **Branch protection** no `main`: PR obrigatório, checks required, sem
  force-push.
- **Convenção de commit** já em uso (`feat:`, `fix:`, `update:`…) — manter;
  opcional `commitlint` no CI.
- **Dependabot / renovate** mensal para segurança (Next 14.1.2 já tem CVEs
  conhecidos — atualizar cedo).
- **PR template** curto: o que muda, qual frente/feature (F#), como testar.
- **`CODEOWNERS`** quando o time crescer.

## 6. Roteiro de implantação

Ordem barata → cara, em paralelo com a Frente 1:

1. `.nvmrc` + workflow `ci.yml` com `lint` + `typecheck` + `build`. (meia hora)
2. Branch protection no `main` com esses 3 como required.
3. `data-validate`: schemas Zod + job. Casado com a extensão de schema da
   Frente 1 (F2, F8).
4. Preview deploy por PR (config do host).
5. Vitest: schema tests contra os dados reais; depois unit dos helpers.
6. Playwright smoke de links + status das rotas.
7. Lighthouse CI (entra junto com a Frente 2, que é quem move os números).

## 7. Interseção MLOps / DevOps — mapa explícito

| Prática aqui | Equivalente em MLOps |
|---|---|
| `tail-data` com schema e histórico Git | Feature store / dataset versionado com contrato |
| `data-validate` no CI | Data validation gate (Great Expectations / TFDV) |
| `sync-data` como passo com relatório | Data pipeline com data quality report |
| Preview deploy por PR | Ambiente de avaliação de modelo candidato (staging/shadow) |
| Checks required + rollback imutável | Model registry com promoção/rollback |
| Lighthouse CI (métrica que barra merge) | Métrica de modelo como gate de release |
| Playwright smoke em produção | Monitoramento de saúde do serviço servido |
| Runbook de gestão (contas, secrets, rollback) | Runbook de operação de modelo |

Nenhum modelo hoje. Mas quando a diretoria colocar um (ex.: busca semântica nos
posts, classificação de projetos por tipo), a esteira de dados + CI + preview +
gate de métrica já existe — só troca o artefato.
