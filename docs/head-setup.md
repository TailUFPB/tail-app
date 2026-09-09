# HEAD by TAIL: setup and operations

See the [editorial guide](head-by-tail-brief.md) for features and [technical reference](head-architecture.md) for code, data, and APIs.

## Local preview

Requires Node.js 22+.

```sh
npm ci
npm run head:demo # optional local samples
npm run dev -- --hostname 127.0.0.1
```

Open `http://127.0.0.1:3000`:

| Route | Purpose |
| --- | --- |
| `/blog` | Public journal |
| `/blog/[slug]` | Published language edition |
| `/admin` | Editorial dashboard |
| `/admin/posts/[id]` | Editor |
| `/admin/access` | Owner-managed publishing access |
| `/admin/sign-in` | GitHub sign-in |
| `/admin/playground?language=en` or `pt` | Public editor demo; separate browser-local drafts |

The playground cannot publish, upload, or access private posts. The optional seed creates eight labeled sample stories, including linked EN/PT audio editions and a generated tone. It skips existing samples and refuses production or non-default storage. Nothing seeds automatically; production starts empty.

## GitHub sign-in and permissions

1. A **TailUFPB organization owner** registers a GitHub OAuth app under the organization. Set its local callback to `http://127.0.0.1:3000/api/auth/callback/github`.
2. Copy `.env.example` to `.env.local`; fill in the settings below. Never commit secrets.
3. Restart the server. Sign in with a personal GitHub account; approve organization access if GitHub requires it.
4. Organization owners open **Access** and grant other members publishing access by username.

| Setting | Meaning |
| --- | --- |
| `GITHUB_ID`, `GITHUB_SECRET` | OAuth client credentials |
| `NEXTAUTH_SECRET` | Session secret; generate with `openssl rand -base64 32` |
| `NEXTAUTH_URL` | Exact browser origin; local default `http://127.0.0.1:3000` |
| `HEAD_GITHUB_ORG` | Organization; defaults to `TailUFPB` |
| `HEAD_DATA_DIR` | Database/media directory; defaults to `.head-data` |
| `HEAD_DATABASE_URL`, `HEAD_DATABASE_TOKEN` | Optional remote libSQL database; media still needs persistent disk |

Organization owners automatically have publishing and access-management rights. Other users need **active organization membership plus explicit approval**. All approved admins can edit all stories; only owners can grant/revoke access. Removing an approval preserves content and credits. Owners retain access through their organization role.

Membership is rechecked on protected requests; GitHub errors deny access. Sessions last up to eight hours. Approved identities use immutable GitHub IDs. OAuth tokens remain in encrypted session cookies and are excluded from the public session response.

## Storage and production

Local data: `.head-data/head.db`; uploaded files: `.head-data/media`. Both are excluded from Git. Tables and the translation-group migration initialize automatically.

Use a Node server with persistent disk, HTTPS, a production OAuth callback, and matching `NEXTAUTH_URL`. Set an absolute `HEAD_DATA_DIR` outside the public web root. Configure proxy request limits for up to **101 MiB** multipart uploads. Start with a separate empty production directory.

```sh
npm ci
npm run build
npm start
```

Back up the database and media together. For a simple local-disk backup, stop writes/server, copy the complete data directory, then restart. Restore a matching database/media snapshot and retain the same storage configuration. A remote database needs its own consistent backup alongside media.

Scheduling runs on the first content/admin read after the due time; no cron is required. It controls visibility, not notifications. Dates are stored as ISO timestamps; displayed dates use UTC.

## Limits and troubleshooting

- **Sign-in disabled:** configure all three credential/secret variables and restart. **Access denied:** check active membership, approval, and GitHub OAuth organization restrictions.
- **Origin rejected:** `localhost` and `127.0.0.1` differ; `NEXTAUTH_URL` must match the browser origin.
- **Edit conflict:** download Markdown, reload, and reconcile changes. **Upload fails:** check format, file size, and proxy limits.
- **Missing media:** confirm a published linked edition references it and its file exists in the configured directory.
- Ephemeral serverless uploads are unsupported. They require an object-storage adapter and a compatible upload flow.
- No automatic translation, permanent-delete UI, unused-media cleanup, automatic backups, or revision-retention cleanup is included. Search loads published articles into the archive client; large publications will need pagination/search on the server.
- Real OAuth, production storage, and host upload limits require deployment-specific verification. They are not configured by this PR.

## Validation

```sh
npm run test:head
npm run typecheck
npm run lint
npm run build
```

Tests cover publishing, conflicts, scheduling, history, languages, media visibility/validation/ranges, access rules, and request validation. Browser checks cover discovery, language switching, Markdown links, separate drafts, and mobile layouts. Avoid building while the dev server uses the same `.next` directory.
