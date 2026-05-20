#!/usr/bin/env python3
"""
Mirror the tail-data GitHub repo layout into src/data/ (same paths as remote).

Usage:
    python3 scripts/sync_tail_data.py
    python3 scripts/sync_tail_data.py --dry-run

Config: scripts/sync-tail-data.config.json
Source: https://github.com/TailUFPB/tail-data
"""

from __future__ import annotations

import argparse
import json
import sys
import urllib.error
import urllib.request
from pathlib import Path

SCRIPT_DIR = Path(__file__).resolve().parent
ROOT = SCRIPT_DIR.parent
DEFAULT_CONFIG = SCRIPT_DIR / "sync-tail-data.config.json"


def load_config(path: Path) -> dict:
    with path.open(encoding="utf-8") as f:
        return json.load(f)


def github_get(url: str) -> bytes:
    request = urllib.request.Request(
        url,
        headers={
            "Accept": "application/vnd.github+json",
            "User-Agent": "tail-app-sync",
        },
    )
    with urllib.request.urlopen(request, timeout=60) as response:
        return response.read()


def fetch_repo_tree(repo: str, branch: str) -> list[dict]:
    url = f"https://api.github.com/repos/{repo}/git/trees/{branch}?recursive=1"
    payload = json.loads(github_get(url).decode("utf-8"))
    if payload.get("truncated"):
        print("Warning: GitHub tree was truncated; some files may be missing.", file=sys.stderr)
    return payload.get("tree", [])


def download_raw(repo: str, branch: str, path: str) -> bytes:
    url = f"https://raw.githubusercontent.com/{repo}/{branch}/{path}"
    request = urllib.request.Request(url, headers={"User-Agent": "tail-app-sync"})
    with urllib.request.urlopen(request, timeout=60) as response:
        return response.read()


def normalize_content(path: str, content: bytes) -> bytes:
    if not path.endswith(".json"):
        return content
    try:
        parsed = json.loads(content)
        return (json.dumps(parsed, indent=4, ensure_ascii=False) + "\n").encode("utf-8")
    except json.JSONDecodeError:
        return content


def sync_repo_tree(tree: list[dict], config: dict, dry_run: bool) -> list[str]:
    repo = config["repo"]
    branch = config["branch"]
    data_dir = ROOT / config["dataDir"]
    exclude = set(config.get("exclude", []))
    logs: list[str] = []

    blobs = sorted(
        (item for item in tree if item.get("type") == "blob"),
        key=lambda item: item["path"],
    )

    for entry in blobs:
        remote_path = entry["path"]
        if remote_path in exclude:
            continue

        dest = data_dir / remote_path
        message = f"{remote_path} -> {dest.relative_to(ROOT)}"

        if dry_run:
            logs.append(f"[dry-run] {message}")
            continue

        content = normalize_content(remote_path, download_raw(repo, branch, remote_path))
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(content)
        logs.append(message)

    return logs


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Mirror tail-data from GitHub into src/data (same folder layout)",
    )
    parser.add_argument("--config", type=Path, default=DEFAULT_CONFIG)
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    config_path = args.config if args.config.is_absolute() else ROOT / args.config
    if not config_path.exists():
        print(f"Config not found: {config_path}", file=sys.stderr)
        return 1

    config = load_config(config_path)
    repo = config["repo"]
    branch = config["branch"]

    print(f"Fetching tail-data ({repo} @ {branch})...")
    try:
        tree = fetch_repo_tree(repo, branch)
    except urllib.error.HTTPError as exc:
        print(f"GitHub API error: {exc}", file=sys.stderr)
        return 1
    except urllib.error.URLError as exc:
        print(f"Network error: {exc}", file=sys.stderr)
        return 1

    logs = sync_repo_tree(tree, config, args.dry_run)

    if not logs:
        print("Nothing to sync.")
        return 0

    print("\n".join(logs))
    action = "Would update" if args.dry_run else "Updated"
    print(f"\n{action} {len(logs)} file(s) under {config['dataDir']}/")
    print("Local-only files at src/data/ root (homepage.json, etc.) are not removed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
