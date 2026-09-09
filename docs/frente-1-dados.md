# Frente 1 — Atualização de dados

**Objetivo:** o site mostrar a gestão atual, fotos que não quebram, projetos
com link e imagem reais, números honestos. Não é "ligar um banco". É consertar
a fonte e o pipeline.

Features cobertas: F1–F10, e F28 (junto com DevOps).

## 1. Como os dados funcionam hoje

Não há database. Há dois repositórios e um script.

```
GitHub TailUFPB/tail-data          npm run sync-data          tail-app
  {ciclo}/presidence.json     →   (scripts/sync_tail_data.py) →  src/data/{ciclo}/
  {ciclo}/directors.json
  teachers / founders / stats
  images/
```

O script baixa a tree do GitHub e copia arquivo a arquivo para `src/data/`, no
mesmo path. O que **não** existe em `tail-data` (copy de `src/data/web/`,
`fellows.json`, `projects.csv`) fica local e não é apagado.

| Superfície no site | Arquivo hoje | Fonte da verdade |
|---|---|---|
| Presidência e diretores por ciclo | `src/data/{ciclo}/presidence.json`, `directors.json` | `tail-data` |
| Professores, fundadores, stats | `teachers.json`, `founders.json`, `stats.json` | `tail-data` |
| Fotos de gestão | URLs GitHub raw / Drive / CDN LinkedIn | Deveria ser `tail-data/images/` |
| Copy home / about / team | `src/data/web/*.json` | Só no app |
| Fellows Estudar | `src/data/fellows.json` | Só no app |
| Grade de projetos | `src/data/projects.csv` (39 projetos) | Só no app |
| "Featured projects" | `featured-projects.json` | Placeholder (John Doe / Jane Smith); seção comentada |

Ciclos em disco: `2023-1`, `2023-2`, `2024-2`, `2025`, `2026-1`. A página Team
**importa na mão** só `2026-1`, `2025`, `2024-2`. Os de 2023 existem e não
aparecem. Ciclo novo = mudança de código.

Contrato de pessoa (README de `tail-data`): `name`, `link` (LinkedIn),
`picture` (foto no próprio repo).

## 2. O que está sujo

| Problema | Onde | Efeito |
|---|---|---|
| `link` da presidência 2026-1 é URL de **foto** do CDN LinkedIn, com expiry | `2026-1/presidence.json` | Link inútil; foto expira |
| `link` às vezes é thumbnail de Drive, não perfil | fundadores; ciclos 2024-2, 2025 | Clique vai para imagem |
| `WhoCard` recebe `link` e **não usa** | Team | Fotos não são clicáveis |
| Fotos no Drive com `&quot` solto no fim da URL | `teachers.json` | Imagem quebra |
| Fotos em três origens (GitHub raw, Drive, `/images/` local) | vários JSON | Manutenção caótica; Drive some |
| Duplicata de arquivos de foto | `public/images/` e `src/data/images/` | Não se sabe a canônica |
| Sem campo de cargo | diretores | UI só mostra grade de faces |
| Ciclos 2023-1 e 2023-2 invisíveis | `team/page.tsx` | História incompleta |
| Loader de ciclo hardcoded | `team/page.tsx` | Cada gestão nova toca código |

## 3. O que fazer — pessoas (F1, F2, F3, F4, F5)

Fonte da verdade continua `tail-data`. Sem trocar de stack.

1. **Corrigir dado sujo em `tail-data`** — `link` da presidência 2026-1 vira
   URL de perfil; remover `&quot`; trocar thumbnails de Drive por perfil.
2. **Estender schema com `role` opcional** — `"Presidência"`,
   `"Diretoria de Projetos"`, `"Diretoria de MLOps"`, etc. Sem `role`, cai no
   comportamento atual (grade de faces).
3. **Regra de imagem:** `picture` só aponta para arquivo em `tail-data/images/`
   (GitHub raw). Nada de Drive nem CDN. Baixar as fotos que hoje estão fora,
   subir no repo, atualizar as URLs.
4. **Regra de link:** `link` só perfil (LinkedIn), sempre `http(s)`.
5. **`WhoCard` passa a usar o `link`** — foto/nome viram âncora quando há link.
6. **Ciclos por pasta:** a página Team descobre os ciclos varrendo
   `src/data/` em vez de importar um a um. Efeito: publicar um ciclo novo é só
   commitar a pasta em `tail-data` + sync. Os ciclos de 2023 passam a aparecer.
7. **Resolver a duplicata `public/images/` vs `src/data/images/`** — escolher
   uma como canônica, apagar a outra, documentar no README do `tail-data`.

### Fluxo de atualização depois disso

```
editar tail-data  →  commit / PR  →  npm run sync-data no app  →  deploy
```

Ciclo novo não precisa mais de código.

## 4. O que fazer — projetos (F6, F7, F8, F10)

Fonte: `src/data/projects.csv`, só no app, não passa pelo sync. A UI já trata
`link_proj == "a"` como "sem link". Quase toda capa vem do Google Drive.

**Estado das 39 linhas:** 32 de 2023, 7 de 2024, **0 de 2025 e 2026**.
18 com link válido, 21 sem (7 com placeholder `"a"`, 14 vazios). 37 capas no
Drive, 2 sem capa (MonitorAI; Análise ações vs IPCA). 0 featured real.

Trabalho — é **conteúdo**, não engenharia:

1. **Higiene das 39 (F6):** link real no lugar de `"a"`/vazio (ou decidir
   "não há repo" explicitamente); as 2 capas faltantes; migrar capas
   Drive → GitHub (`tail-data/images` ou `public/images/projects`).
2. **Censo 2025 e 2026 (F7):** a gestão lista os projetos que a liga fez e não
   estão no CSV. Essa parte sai da memória/Drive da gestão, não do código.
3. **Featured (F10):** ou escolher 3–6 projetos reais, ou apagar o JSON dummy
   e a seção morta.
4. **Campos que faltam (F8):** `autores`/equipe, diretoria dona, `ciclo`
   (`2024-2`), tipo de link (repo vs demo vs paper), idioma da descrição.
5. **Copy da página:** o hero de `/projects` hoje reusa o texto de About da
   home (isso também está listado na Frente 2, F12).

### Onde os projetos devem morar

Mover para `tail-data` (ex.: `projects.json` no mesmo repo das pessoas) faz o
sync já existente cobrir os dois e acaba com o risco do CSV ficar órfão de
novo. Manter no app funciona, mas repete o problema atual. **Recomendação:
mover para `tail-data`** junto com a extensão de schema (F8).

## 5. Números (F9)

`stats.json` diz `1000+` matrículas, `220+` membros, `45+` projetos — o CSV tem
39. Revisar os três números e a lista de `fellows.json` com a gestão. Copy de
`src/data/web/` entra na Frente 2 (i18n).

## 6. Lint de dados no sync (F28 — ver DevOps)

O passo `sync-data` deixa de só copiar e passa a **validar**, falhando o build
se o dado estiver quebrado:

- `link` de pessoa: `http(s)`, e não é URL de imagem (`.jpg`, `licdn.com`, `drive.google.com`).
- `picture`: só GitHub raw de `tail-data`; nunca Drive/CDN.
- `projects`: `link` é `http(s)` ou `null` (nunca `"a"`); toda linha tem capa; `ciclo` preenchido.
- Relatório no fim: quantos `link` nulos, quantas capas migradas, quantos ciclos achados.
- **Não** alertar pessoa em presidência + diretoria — é permitido.

Detalhe de implementação e onde roda: [`devops-e-qualidade.md`](./devops-e-qualidade.md).

## 7. Supabase — por que não agora

O problema de diretores antigos e projetos furados é **conteúdo + schema**, não
falta de Postgres. Subir pessoas/projetos para o Supabase agora duplica a fonte
(`tail-data` vs tabela) e obriga o time a manter RLS e contas a cada gestão.

Supabase só passa a fazer sentido se a **Frente 3** escolher login por
pessoa/diretoria. Nesse caso a fonte tem que ser **uma** (Supabase), não Git +
banco. O plano de migração está na Frente 3, seção Supabase.

## Aceite da frente

- Página Team mostra todos os ciclos (2023 → 2026-1), sem hardcode.
- Toda pessoa tem `link` de perfil clicável e `picture` em GitHub raw.
- Diretores aparecem com o nome da diretoria.
- 0 linhas de projeto com `link = "a"`; 0 sem capa; todo projeto tem `ciclo`.
- Censo 2025/2026 incorporado (ou registrado como "nada a adicionar").
- `stats.json` revisado com a gestão.
- `sync-data` falha se algum dos itens acima regredir.
