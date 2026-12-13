# Tail App

An app for taiL.

## Syncing team data

For shared data changes, update [tail-data](https://github.com/TailUFPB/tail-data) first, then include the mirrored files in the corresponding `tail-app` change. The sync reads `tail-data`'s `main` branch and preserves paths under `src/data/` (e.g. `src/data/2026-1/presidence.json`). If both changes are under review at once, copy the updated files from the `tail-data` checkout into `src/data/` before testing. Run the sync once the upstream change lands on `main` to verify the copy.

```bash
npm run sync-data
# preview without writing:
python3 scripts/sync_tail_data.py --dry-run
```

Review `git diff -- src/data` after syncing. The script preserves app-only files such as `web/homepage.json`. For a deletion or rename in `tail-data`, remove the old mirrored path in `tail-app` as part of the same change.
