# Tail App

An app for taiL.

## Syncing team data

Cycle folders and `images/` are mirrored from [tail-data](https://github.com/TailUFPB/tail-data) into `src/data/` with the **same paths** as the remote repo (e.g. `src/data/2026-1/presidence.json`).

```bash
npm run sync-data
# preview without writing:
python3 scripts/sync_tail_data.py --dry-run
```

App-only JSON files (`homepage.json`, etc.) live alongside those folders and are not removed by sync.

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
[TailUFPB/processo2fase](https://github.com/TailUFPB/processo2fase), preserving the
original `.ipynb` files in `public/notebooks`. The website does not execute Python.
The reader displays saved text, tables and PNG outputs; Colab handles execution.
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
