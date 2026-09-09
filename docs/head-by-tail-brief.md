# HEAD by TAIL: product and editorial guide

TAIL's public journal for projects, research, classes, and community stories. This guide describes the implementation; see [setup](head-setup.md) and [technical reference](head-architecture.md).

## Reading

- **Find HEAD:** desktop/mobile navigation, footer, and three latest stories below the homepage hero.
- **Browse `/blog`:** one featured story, newest-first archive, combined category/language/search filters, and Load more. Search covers title, summary, and body. Filters live in the URL; browser Back restores them. **All stories** opens the unfiltered archive.
- **Read `/blog/[slug]`:** title, introduction, authors, dates, language, estimated reading time, optional cover, collapsible contents, inline media, copy-link sharing, and related stories.
- **Identity:** existing Inter font, dark background, cyan accents, spacious reading column, responsive layout, and reduced-motion support. Interface text remains English.
- Reading needs no account. Comments, reactions, subscriptions, and following are not included.

## Writing

Open `/admin`, create a story, and fill in its title, introduction, category, language, and authors. Categories: **Projects, Research, Classes, Community**. Multiple authors use commas; official announcements can credit **TAIL**. Credits do not grant access. Cover image, cover description, and related project/class link are optional; a cover requires a description before publication.

Write Markdown on the left and inspect the live preview on the right. Mobile uses **Write / Preview** tabs. The toolbar inserts headings, emphasis, lists, quotes, code, links, and media. Select text and press **Cmd+K / Ctrl+K** to insert a link. **Download Markdown** exports the title, introduction, and body; it does not bundle media or history.

## Publication lifecycle

| Action | Effect |
| --- | --- |
| Autosave | Saves a private draft after 1.2 seconds of inactivity; readers see the previous published edition. |
| Preview | Shows the full article. The current saved draft must be previewed before first publication or scheduling. |
| Publish / Update | Makes the draft public immediately; preserves the first publication date and published URL. Cancels any pending schedule. |
| Schedule | Freezes a copy for a future time. Later draft edits do not change it; cancel and reschedule to replace it. |
| Cancel schedule | Removes the pending copy; preserves the draft and existing public edition. |
| Unpublish | Hides that language edition, cancels its schedule, and clears its featured flag. Keeps drafts and history. |
| Restore revision | Replaces the private draft while preserving its language. Publish/Update explicitly to expose it. |
| Feature | Selects the featured story from published content; shown only in the unfiltered archive. |

History displays the latest 100 snapshots. Concurrent edits stop with a conflict message: download your draft before reloading. Approved admins can maintain any story; no second-person publishing approval is required.

## English and Brazilian Portuguese

Use **Language versions** to add or open the other edition. Each story supports one `en` and one `pt` version, with independent URLs, drafts, revisions, previews, schedules, and publication states.

Translation is manual. A new edition starts with blank title, introduction, body, and media descriptions; author credits, category, cover URL, and related URL are copied. Published/scheduled editions keep their language. Only published editions appear in the reader language switch and search-engine language links.

The default feed shows each story once, preferring English. Language filters select that language; related stories prefer the current language. Linked editions can share uploaded media.

## Media

Use **Insert media** to upload a file or enter an HTTPS URL/site-relative path. Images need descriptions; recordings should include labels and written descriptions or transcripts. Playback never autoplays. YouTube/Vimeo embeds are supported; arbitrary iframes and raw HTML are not.

```md
![Image description](https://example.com/image.jpg)
[Recording](https://example.com/audio.mp3 "audio")
[Video](https://example.com/video.mp4 "video")
[Captioned video](https://example.com/video.mp4 "video /captions.vtt")
[Hosted video](https://www.youtube.com/watch?v=VIDEO_ID "video")
```

| Upload | Formats | Limit |
| --- | --- | --- |
| Image | JPEG, PNG, WebP, GIF | 10 MiB |
| Audio | MP3, WAV, OGG, FLAC, M4A | 50 MiB |
| Video | MP4, WebM | 100 MiB |
| Captions | WebVTT | 1 MiB |

Files are checked by signature; SVG/HTML uploads are rejected. Duration is unrestricted; codec support depends on the browser. Uploaded media stays public while a published edition in its story group references it. For unrelated stories, upload separately. External media follows its host's access rules.
