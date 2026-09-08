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

The public publication lives at `/blog`. The editor playground at `/admin/playground` works without GitHub setup. See [HEAD setup and publishing guide](docs/head-setup.md) for local preview, organization access, media limits, and production storage requirements.
