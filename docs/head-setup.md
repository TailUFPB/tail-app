# Running HEAD by TAIL

## Local preview

Use Node.js 22 or later. Install dependencies, add the optional local sample content, and run the development server:

```sh
npm install
npm run head:demo
npm run dev -- --hostname 127.0.0.1
```

- Publication: http://127.0.0.1:3000/blog
- Homepage integration: http://127.0.0.1:3000/
- Editor playground: http://127.0.0.1:3000/admin/playground
- Editorial workspace: http://127.0.0.1:3000/admin

The sample script only writes to the default local database, marks every sample article, and refuses to run against a configured remote database or in production mode. It is never run automatically. The sample audio is a generated, low-volume tone, not a research recording. A fresh production installation has no articles.

The playground uses the real Markdown editor and renderer, but saves only in the current browser. It has no publishing or upload permission and cannot access private articles. GitHub is not required to try it.

## Connect GitHub sign-in

1. An owner of the **TailUFPB organization** creates a GitHub OAuth application under the organization, using the website URL and `/api/auth/callback/github` as its callback path.
2. Copy `.env.example` to `.env.local` and enter the OAuth client ID and secret. Generate a session secret with `openssl rand -base64 32` and set `NEXTAUTH_SECRET`. Never commit these values.
3. Set `NEXTAUTH_URL` to the exact origin used in the browser. For this preview it is `http://127.0.0.1:3000`; `localhost` is a different origin.
4. Restart the server. Sign in with a personal GitHub account belonging to the organization. Allow the OAuth app to read organization membership. If GitHub restricts third-party OAuth access, an organization owner must approve the app for TailUFPB.
5. Organization owners automatically manage HEAD. Use **Access** to grant publishing access to other members by GitHub username. Ordinary membership alone does not grant access.

GitHub organizations are not login accounts. HEAD is owned by TailUFPB, while people sign in using their own accounts. This updates the original brief's single-person owner assumption to match the requested organization ownership.

Permissions are checked on the server on every protected request. GitHub membership must be active, and the user must be an organization owner or appear in HEAD's admin list. Admin records use immutable GitHub user IDs. Removing an admin prevents further access without deleting posts or author credits. GitHub tokens stay inside encrypted server session cookies and are not returned by the session API. If GitHub membership cannot be verified, access is denied.

## Writing and publishing

The editor has Markdown on the left and a live preview on the right. On narrow screens, switch between **Write** and **Preview**. The toolbar inserts Markdown at the cursor. Select text and press `Cmd+K` or `Ctrl+K` to insert a link.

Story details contain category, language, authors, URL, optional cover image, and a related project or class link. Separate multiple authors with commas. Attribution is independent of publishing access.

- **Autosave** saves a private draft after a short pause. It never changes a published article.
- **Preview** shows the full article. The first publication requires previewing the current saved draft.
- **Publish** makes the draft public. **Update** replaces the public version with the current draft. Updates preserve the original URL and publication date.
- **Schedule** stores a frozen copy of the draft for the chosen future time. Later autosaves do not change that copy. Cancel and reschedule to replace it.
- Scheduled content becomes visible on the first public or admin read at or after its due time. These pages are dynamic, so no cron or deployment is required. This is visibility scheduling, not an outbound notification service.
- **Unpublish** hides an article while preserving its draft, author credits, and history.
- **Revision history** shows up to 100 recent versions. Restoring changes the private draft; click Update to make a restored version public.
- If another session changes a post, saving stops with a conflict message. Download your Markdown before reloading. The server never silently overwrites a competing edit.
- The star beside a published story selects the single featured article.

## Images, video, and audio

Use **Insert media** to enter a URL or upload a file. The server checks file signatures, not just filenames. SVG and HTML uploads are not accepted.

| Media    | Formats                  | Maximum size |
| -------- | ------------------------ | ------------ |
| Images   | JPEG, PNG, WebP, GIF     | 10 MiB       |
| Audio    | MP3, WAV, OGG, FLAC, M4A | 50 MiB       |
| Video    | MP4, WebM                | 100 MiB      |
| Captions | WebVTT                   | 1 MiB        |

These are initial implementation defaults. Duration is not separately limited. Playback depends on codecs supported by the reader's browser.

```md
![Describe the image](https://example.com/image.jpg)

[Original recording](https://example.com/sample.mp3 "audio")

[Research demo](https://example.com/demo.mp4 "video")

[Captioned demo](https://example.com/demo.mp4 "video /path/to/captions.vtt")

[Hosted video](https://www.youtube.com/watch?v=VIDEO_ID "video")
```

YouTube and Vimeo URLs use an explicit embed allowlist. Raw HTML and arbitrary iframe markup are not supported. Add transcripts as Markdown beneath recordings. External media belongs to its external host and follows that host's privacy and availability rules.

Uploaded files stay private until referenced by a published article. The media route checks publication state on every request, supports byte ranges for seeking, and prevents shared caching so unpublishing also removes public media access. Avoid moving an uploaded file to a different post; upload it into the destination post instead.

## Persistence and deployment

The default database is SQLite through libSQL, stored in `.head-data/head.db`. Uploaded files live in `.head-data/media`. Both paths are ignored by Git. This is a working local and persistent-Node-server implementation, not a browser-only CMS.

For production, use a Node server with a persistent disk. Set `HEAD_DATA_DIR` to an absolute persistent directory, keep that directory outside the public web root, and back up the database and media together. Use a separate empty production directory; do not deploy the local sample database. The first run creates tables automatically.

An optional remote libSQL database can be selected with `HEAD_DATABASE_URL` and `HEAD_DATABASE_TOKEN`. Media still uses the configured persistent directory. Ephemeral serverless filesystems are **not supported for uploads** in this version. A serverless deployment needs an object-storage adapter and an upload flow compatible with that host's request limits before launch. No paid services are created by this implementation.

Use HTTPS and the production origin in `NEXTAUTH_URL`. Configure the host or reverse proxy for the upload limits above. Verify GitHub sign-in and membership checks against the real organization before launch; local checks cannot validate an unconfigured OAuth application.

## UI sources

The animated underline filters adapt [Modern UI's Underline Tabs](https://modern-ui.org/docs/components/underline-tabs). Article contents use its [Accordion](https://modern-ui.org/docs/components/accordion) structure and motion on top of Radix UI. The source repository is [thangdevalone/modern-ui](https://github.com/thangdevalone/modern-ui). HEAD retains the existing project's Radix components instead of installing a second full UI library. Motion respects `prefers-reduced-motion`.

## Checks

```sh
npm run test:head
npm run typecheck
npm run lint
npm run build
```

No commit, push, deployment, or organization configuration is part of the local preview.

## English and Portuguese versions

Each story can have one English version and one Brazilian Portuguese version. In the editor, use **Language versions → Add Português (BR)** or **Add English** to create a linked draft. Write the translated title, summary, body, captions, and image descriptions; translation is manual. Author credits, category, and cover URL are copied as a starting point.

Each language has its own URL, autosave, revision history, preview, publishing, scheduling, and unpublishing. Publishing a translation does not change the other version. A published or scheduled version keeps its language. Restoring a revision preserves the current language. The reader language switch and search-engine language links show only published versions.

The default feed shows one card per story, preferring English. Language filters show the requested language. Related stories prefer the current language. Media uploaded to a story can be shared with its linked translation; it remains publicly accessible while at least one published version references it.
