# HEAD by TAIL: technical reference

[Editorial guide](head-by-tail-brief.md) · [Setup and operations](head-setup.md)

## Code map

| Location | Responsibility |
| --- | --- |
| `src/app/blog/` | Dynamic public archive, article pages, metadata, loading/errors |
| `src/app/admin/` | Dashboard, access management, sign-in, editor, playground |
| `src/app/api/head/` | Validated publishing, translation, media, and access endpoints |
| `src/app/api/auth/[...nextauth]/` | NextAuth GitHub OAuth |
| `src/components/head/` | Reader UI, editor, dialogs, Markdown/media rendering |
| `src/common/lib/head/types.ts` | Content validation, types, language selection, dates |
| `src/common/lib/head/db.ts`, `store.ts` | Schema, transactions, snapshots, scheduling, access records |
| `src/common/lib/head/auth.ts`, `http.ts` | Membership/session checks, origin/body validation, errors |
| `src/common/lib/head/media.ts`, `markdown.ts` | File validation/storage, byte ranges, headings, embed allowlist |
| `src/app/head.css` | Scoped publication/editor styles |
| `scripts/seed-head.ts`, `tests/head.test.ts` | Local samples and automated checks |

Runtime: Next.js 15 App Router, React, TypeScript, NextAuth v4, libSQL, React Markdown/GFM, Radix, Framer Motion. The `@/lib/` alias resolves to `src/common/lib/`.

## Data and invariants

| Table | Stored data |
| --- | --- |
| `head_posts` | ID, unique slug, translation group, private draft, public snapshot, frozen scheduled snapshot, timestamps, version/preview counters, featured flag |
| `head_revisions` | Content snapshots with post ID, action, actor login, timestamp |
| `head_admins` | Immutable GitHub ID, login, granting actor, date |
| `head_media` | File ID, owning post, detected MIME type, size, original filename; bytes live on disk |

A unique index allows only one draft per language per translation group. Public reads use `live` snapshots only. Mutations use transactions and a version check; stale writes return 409. Scheduled releases increment the version. Revision restoration keeps the edition's current language. Published slugs remain fixed, including after unpublishing.

Content contains title (160 characters), summary (400), Markdown (200,000), category, `en`/`pt`, up to 12 author names (100 each), cover URL/description, related URL/label, and a sample-content flag. URLs accept HTTPS or site-relative paths. First publication requires a title, summary, nonblank body, author, current preview, and description for any cover.

## HTTP API

All paths below start with `/api/head`. Every mutation requires a matching `Origin`. JSON requests are limited to 1,000,000 bytes. Protected routes require an approved GitHub session.

| Method / path | Request and result |
| --- | --- |
| `POST /posts` | Create a blank draft; returns `Post` (201). |
| `GET /posts/:id` | Returns `{ post, revisions }`; private, no-store. |
| `PUT /posts/:id` | `{ action, version, ... }`; returns updated `Post`. Actions: `save`, `preview`, `publish`, `schedule`, `cancel-schedule`, `unpublish`, `restore`. |
| `PATCH /posts/:id` | `{ featured: boolean }`; returns `{ ok: true }`. |
| `POST /posts/:id/translations` | `{ language: "en" | "pt" }`; returns new or existing linked `Post` (201). |
| `POST /posts/:id/media` | Multipart `file`; returns `{ url, mime, kind }` (201). Total body limit: 101 MiB. |
| `GET /media/:id` | Public only with a published reference in the owning translation group; otherwise admin-only. Supports single byte ranges (206), invalid ranges (416), and `private, no-store`. |
| `POST /admins` | Owner-only `{ login }`; resolves a personal GitHub account and grants approval. |
| `DELETE /admins` | Owner-only `{ githubId }`; revokes approval. |

For `save`, send `content` and optional `slug`; `schedule` takes `scheduledAt`; `restore` takes `revisionId`. All `PUT` actions require the current integer `version`. Errors generally return `{ error }`: 400 validation, 401 sign-in, 403 permissions/origin, 404 missing, 409 conflict, 413 too large, 500 unexpected failure. Media hiding/range failures may have empty or plain-text bodies.

## Rendering and privacy

Markdown uses GFM and stable heading IDs. Raw HTML is not rendered. Video embeds allow YouTube/Vimeo only. Uploaded files are signature-checked; access is evaluated on each request. Unpublishing the last referencing edition removes future public access; already downloaded copies cannot be recalled.

Article metadata includes title, summary, authors, dates, optional cover, canonical URL, and published language alternates. The archive deduplicates language groups, preferring English; filters apply before language selection.

## Design sources

Modern UI's [Underline Tabs](https://modern-ui.org/docs/components/underline-tabs) and [Accordion](https://modern-ui.org/docs/components/accordion) inform filter motion and article contents, using existing Radix components. [Upstream source](https://github.com/thangdevalone/modern-ui). HEAD uses TAIL's Inter typography and dark/cyan identity; custom story artwork supplies cover fallbacks.
