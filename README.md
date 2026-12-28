# Tail App

An app for taiL.

## Social preview images

Set `NEXTAUTH_URL` to the public site origin at build time as well as at runtime. Next.js uses it to resolve relative image paths in static social previews. For Docker, export it before running `docker build --build-arg NEXTAUTH_URL .`.

## Deploying to Vercel

Pushes to `main` deploy to production. Set `NEXTAUTH_URL` to the public origin for the Production environment only.

Vercel has no persistent disk. Without `HEAD_DATABASE_URL`, HEAD shows only the posts in `content/head` and the editor is disabled. Publishing from the editor also needs remote media storage, which is not implemented yet.

## HEAD posts

Posts live in `content/head/<key>.<pt|en>.md` and go live with the site. The two languages of a post share the same `<key>`. The header takes one `field: value` per line:

- Required: `title`, `summary`, `category` (Projects, Research, Classes or Community), `slug` (unique per language) and `publishedAt` (YYYY-MM-DD).
- Optional: `authors` (comma separated), `cover`, `coverAlt`, `relatedUrl` and `relatedLabel`.

Covers go in `public/images/head`. Run `npm run test:head` to validate every post. Posts from the editor appear alongside these; if two share a slug, the file wins.

## Syncing team data

For shared data changes, update [tail-data](https://github.com/TailUFPB/tail-data) first, then include the mirrored files in the corresponding `tail-app` change. The sync reads `tail-data`'s `main` branch and preserves paths under `src/data/` (e.g. `src/data/2026-1/presidence.json`). If both changes are under review at once, copy the updated files from the `tail-data` checkout into `src/data/` before testing. Run the sync once the upstream change lands on `main` to verify the copy.

```bash
npm run sync-data
# preview without writing:
python3 scripts/sync_tail_data.py --dry-run
```

Review `git diff -- src/data` after syncing. The script preserves app-only files such as `web/homepage.json`. For a deletion or rename in `tail-data`, remove the old mirrored path in `tail-app` as part of the same change.
## Study notebooks

`/notebooks` lists the main questions by edition and predominant topic. The chart
uses the same catalog as the question list. Standalone extras count once;
subquestions remain in the reader and are not counted separately. Repeated
questions count once per edition. Subjects are editorial classifications, not
labels supplied by the source repository. The notebook content stays in Portuguese.

```bash
npm run sync-notebooks
npm run test:notebooks
```

The import snapshots all notebooks from one commit of
[TailUFPB/processo2fase](https://github.com/TailUFPB/processo2fase), converting
each edition to Markdown in `content/notebooks` (figures go to
`public/images/notebooks`, which needs `pillow`). The app never hosts `.ipynb` files:
readers open the originals on GitHub or run them in Colab. Saved code outputs are
not imported.
External images and dataset URLs retain their original availability constraints.

Review `src/data/notebooks/curation.json` when updating sources: each main question
has a stable ID, expected title, predominant topic and specific subject. The script
rejects new, removed or renamed questions until their classification is reviewed.
Also review unchanged titles for changes to the actual task. Run sync and tests,
then publish the updated snapshot; visitors never need GitHub API access. Source
and Colab links use the recorded commit. Historical deadlines/forms stay in their
original context and are not treated as current applications.

For an offline import, supply `--source-dir <directory>` with `tree.json` from the
GitHub recursive tree API and one original `<period>.ipynb` per edition.
