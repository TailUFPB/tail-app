# Tail App

An app for taiL.

## Syncing team data

Cycle folders and `images/` are mirrored from [tail-data](https://github.com/TailUFPB/tail-data) into `src/data/` with the **same paths** as the remote repo (e.g. `src/data/2026-1/presidence.json`).

```bash
npm run sync-data
# preview without writing:
python3 scripts/sync_tail_data.py --dry-run
```

App-only JSON files (`homepage.json`, `about.json`, etc.) live alongside those folders and are not removed by sync.

## HEAD by TAIL

Public journal at `/blog`; browser-only editor demo at `/admin/playground`.

- [Features and editorial guide](docs/head-by-tail-brief.md): reading, writing, publishing, languages, and media.
- [Setup and operations](docs/head-setup.md): local preview, GitHub access, configuration, backups, and deployment limits.
- [Technical reference](docs/head-architecture.md): code map, data model, APIs, validation, and design sources.
