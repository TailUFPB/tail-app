# HEAD by TAIL

Status: Design decisions agreed during the user interview. This brief records the intended product; it does not describe implemented functionality.

## Purpose and audience

HEAD by TAIL is TAIL's public publication for project stories, research explainers, classes, and community announcements. Its primary audience is prospective members and curious visitors outside TAIL. Articles should be accessible while allowing technical depth where appropriate.

Anyone can read published posts without an account. Only explicitly approved admins can create, edit, schedule, and publish posts. Organization membership alone never grants publishing access.

## Identity and placement

- Use **HEAD by TAIL** as the full publication name and **HEAD** as the navigation label.
- Give HEAD a distinct editorial identity within the existing TAIL website: retain the dark background, cyan accents, and the existing Inter font, with larger headlines, generous spacing, and quiet reading layouts.
- Add HEAD to desktop and mobile navigation.
- Place **Latest from HEAD** directly below the homepage hero, showing the three most recent published posts and an **Explore HEAD** link.
- Use `/blog` for the publication landing page, as discussed in the interview.
- Keep the Projects catalog separate. Articles can link to related project entries.

## Landing page and discovery

- Present one admin-selected featured story, followed by posts ordered newest first.
- Provide category filters for **Projects**, **Research**, **Classes**, and **Community**.
- Provide language filters and search across titles, summaries, and article text.
- Allow search, category, and language filters to work together.
- Show the featured story only in the unfiltered view.
- Each preview shows a title, summary, credited author or authors, publication date, language label, and optional image.
- Use **Load more** rather than infinite scrolling.
- Preserve discovery filters when the reader returns from an article.

## Article experience

- Every post has a title, a short introduction, and its own shareable page, including posts centered on a recording.
- Use a focused reading column roughly 720px wide, with generous line spacing and an optional cover image. Images and video can extend beyond the text column.
- Show authors, original publication date, category, estimated reading time, and language near the article header.
- Provide a collapsible table of contents for long articles. Keep sidebars out of the reading flow.
- Include author credits, related posts, and a relevant project or class link where applicable at the end of an article.
- Provide copy-link sharing.
- Do not include reader accounts, comments, reactions, or author following at launch.

## Language and attribution

- Keep the interface in English, matching the existing website.
- Support posts in English and Portuguese. Authors choose the language for each post.
- Show language labels on previews and articles. Translations are optional; automatic translation is not required.
- Credit actual contributors, including multiple authors, independently of the admin who publishes the post.
- Use **TAIL** as the author for official announcements.
- Credited contributors do not need publishing access.

## Media

- Support text, images, video, and audio within articles.
- Support direct uploads and external embeds: image and audio uploads, externally hosted video, and direct video uploads when needed for research demonstrations.
- Show upload progress, media previews, and clear file limits before upload.
- Support captions, transcripts, and labeled audio samples for research comparisons.
- Display playback controls inline. Never autoplay media.
- Insert media markup at the cursor in the Markdown editor.

## Admin editor

The final editing choice is Markdown with a live preview. This replaces the earlier visual block editor proposal.

- On desktop, show editable Markdown on the left and a live article preview on the right.
- On mobile, provide **Write** and **Preview** tabs.
- Follow Markdown writing conventions.
- Support `Cmd+K` on macOS and `Ctrl+K` on other platforms: selected text plus a URL produces `[selected text](url)`.
- Provide a toolbar and media upload controls that insert markup at the cursor.
- Keep editing controls in a separate admin area.
- Autosave drafts and provide explicit **Publish** and **Update** actions.
- Require a preview before first publication.

## Publishing and editing

- Approved admins can publish directly; no second-admin approval workflow is required at launch.
- Allow admins to schedule posts, edit drafts and published posts, and unpublish posts.
- For a published post, autosave edits privately. Readers continue to see the last published version until an admin clicks **Update**.
- Preserve the article URL and original publication date through updates.
- Show an updated date after published changes.
- Keep revision history so previous versions can be recovered.

## Access management

- Use GitHub sign-in with explicitly owner-approved accounts. Do not provide public registration.
- One designated owner manages the admin access list.
- Place **Admin sign-in** in the footer, keeping the main navigation focused on public content.
- Revoking admin access blocks editing and publishing but preserves posts and author credits.
- Other admins can continue maintaining those posts.

## Repository context

The repository was cloned into the current workspace over HTTPS after SSH authentication failed. The inspected application uses Next.js 14, React, Tailwind CSS, Inter typography, a dark palette, and cyan accents. It has a Projects catalog but no publishing or login system was found during inspection.

The existing mobile navigation contains links to `/timeline` and `/map`, for which no matching route files were found. When integrating HEAD, review mobile navigation against the actual public routes.

## Remaining implementation decisions

These details were not settled in the design interview and must not be treated as approved technology choices or configured resources:

- The initial owner's GitHub account and the production sign-in configuration.
- Content persistence, authentication implementation, media storage, deployment environment, and operating budget.
- Concrete upload size, duration, and format limits, plus supported external embed providers.
- Markdown syntax for video and audio and the rendering approach for safe embeds.
- The scheduling mechanism and exact behavior for concurrent admin edits.
- Initial real articles, images, recordings, and author information.

## Acceptance checks for implementation

- Readers can discover HEAD from desktop navigation, mobile navigation, and the homepage, then search, filter, and read without signing in.
- Articles render Markdown and supported media responsively, without autoplay.
- Admins can write Markdown beside a live preview, insert links with the keyboard shortcut, and save drafts.
- Publishing, scheduling, updating, unpublishing, and restoring previous content versions preserve the agreed public and private states.
- Unpublished edits never appear publicly before **Update**. Public discovery surfaces expose only published content.
- A GitHub account without explicit admin access cannot create, change, publish, or upload content, even if it belongs to TAIL.
- Revoking access preserves existing content and attribution while preventing further edits by the revoked account.

## Linked language versions

Posts support linked English and Brazilian Portuguese editions. Admins edit and publish each edition independently, including its title, summary, Markdown, and media descriptions. Readers switch between published editions. The main feed prefers English and shows each story once. Translation is manual.
