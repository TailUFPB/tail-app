"use client";

import Link from "next/link";
import {
  useCallback,
  useDeferredValue,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  ArrowLeft,
  Bold,
  Italic,
  Heading2,
  Link2,
  ImagePlus,
  Code,
  List,
  Quote,
  Eye,
  History,
  HelpCircle,
  Settings2,
  Upload,
  Check,
  Calendar,
} from "lucide-react";
import {
  categories,
  contentSchema,
  dateLabel,
  postStatus,
  safeUrl,
  type Content,
  type Post,
  type Revision,
  type LanguageVersion,
} from "@/lib/head/types";
import { Markdown } from "./Markdown";
import { ArticleView } from "./ArticleView";
import { EditorDialog } from "./EditorDialog";

type Modal =
  "link" | "media" | "preview" | "history" | "help" | "unpublish" | null;
const signature = (content: Content, slug: string) =>
  JSON.stringify([content, slug]);
const escapeLabel = (text: string) => text.replace(/[\[\]\\]/g, "\\$&");
const escapeUrl = (text: string) =>
  text.replace(/[\s()"<>]/g, (character) => encodeURIComponent(character));

export function Editor({
  initialPost,
  playground = false,
  versions = [],
}: {
  initialPost: Post;
  playground?: boolean;
  versions?: LanguageVersion[];
}) {
  const playgroundStorageKey =
    initialPost.draft.language === "pt"
      ? "head-editor-playground-pt"
      : "head-editor-playground";
  const [post, setPost] = useState(initialPost);
  const [content, setContent] = useState(initialPost.draft);
  const [slug, setSlug] = useState(initialPost.slug);
  const [authors, setAuthors] = useState(initialPost.draft.authors.join(", "));
  const [saved, setSaved] = useState("All changes saved");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [modal, setModal] = useState<Modal>(null);
  const [mode, setMode] = useState("write");
  const [history, setHistory] = useState<Revision[]>([]);
  const [schedule, setSchedule] = useState("");
  const [url, setUrl] = useState("");
  const [label, setLabel] = useState("");
  const [mediaKind, setMediaKind] = useState("image");
  const [captions, setCaptions] = useState("");
  const [progress, setProgress] = useState<number | null>(null);
  const [dialogError, setDialogError] = useState("");
  const textarea = useRef<HTMLTextAreaElement>(null);
  const selection = useRef({ start: 0, end: 0 });
  const current = useRef({ content, slug });
  current.current = { content, slug };
  const server = useRef(initialPost);
  const lastSaved = useRef(signature(initialPost.draft, initialPost.slug));
  const queue = useRef<Promise<unknown>>(Promise.resolve());
  const conflicted = useRef(false);
  const ready = useRef(!playground);
  const deferredMarkdown = useDeferredValue(content.markdown);

  useEffect(() => {
    if (!playground) return;
    try {
      const raw = localStorage.getItem(playgroundStorageKey);
      if (raw) {
        const data = contentSchema.parse(JSON.parse(raw));
        setContent(data);
        setAuthors(data.authors.join(", "));
        lastSaved.current = signature(data, initialPost.slug);
      }
    } catch {
      setError(
        "Saved playground text could not be restored. The sample is shown instead.",
      );
    }
    ready.current = true;
  }, [playground, initialPost.slug, playgroundStorageKey]);

  const save = useCallback((): Promise<Post> => {
    const snapshot = { ...current.current };
    const task = queue.current
      .catch(() => undefined)
      .then(async () => {
        if (conflicted.current)
          throw new Error("Resolve the conflicting edit before saving again.");
        if (signature(snapshot.content, snapshot.slug) === lastSaved.current)
          return server.current;
        setSaved("Saving…");
        if (playground) {
          localStorage.setItem(
            playgroundStorageKey,
            JSON.stringify(snapshot.content),
          );
          server.current = {
            ...server.current,
            draft: snapshot.content,
            slug: snapshot.slug,
            version: server.current.version + 1,
            savedAt: new Date().toISOString(),
          };
        } else {
          const response = await fetch(`/api/head/posts/${initialPost.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              action: "save",
              version: server.current.version,
              content: snapshot.content,
              slug: snapshot.slug,
            }),
          });
          const data = await response.json();
          if (!response.ok) {
            if (response.status === 409) conflicted.current = true;
            throw new Error(data.error);
          }
          server.current = data;
        }
        lastSaved.current = signature(snapshot.content, snapshot.slug);
        setPost(server.current);
        setSaved(
          signature(current.current.content, current.current.slug) ===
            lastSaved.current
            ? playground
              ? "Saved in this browser"
              : "All changes saved"
            : "Unsaved changes",
        );
        setError("");
        return server.current;
      });
    queue.current = task;
    return task;
  }, [initialPost.id, playground, playgroundStorageKey]);

  useEffect(() => {
    if (!ready.current) return;
    if (signature(content, slug) === lastSaved.current) {
      setSaved(playground ? "Saved in this browser" : "All changes saved");
      return;
    }
    setSaved("Unsaved changes");
    const timeout = setTimeout(() => {
      void save().catch((failure) => {
        setSaved("Not saved");
        setError(failure.message);
      });
    }, 1200);
    return () => clearTimeout(timeout);
  }, [content, slug, save, playground]);

  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => {
      if (
        signature(current.current.content, current.current.slug) !==
        lastSaved.current
      ) {
        event.preventDefault();
        event.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);

  const patch = <K extends keyof Content>(key: K, value: Content[K]) =>
    setContent((previous) => ({ ...previous, [key]: value }));
  const rememberSelection = () => {
    if (textarea.current)
      selection.current = {
        start: textarea.current.selectionStart,
        end: textarea.current.selectionEnd,
      };
  };
  function insert(value: string) {
    const { start, end } = selection.current;
    setContent((previous) => ({
      ...previous,
      markdown:
        previous.markdown.slice(0, start) +
        value +
        previous.markdown.slice(end),
    }));
    setModal(null);
    requestAnimationFrame(() => {
      textarea.current?.focus();
      textarea.current?.setSelectionRange(
        start + value.length,
        start + value.length,
      );
      selection.current = {
        start: start + value.length,
        end: start + value.length,
      };
    });
  }
  function format(before: string, after = "", placeholder = "text") {
    rememberSelection();
    const selected = content.markdown.slice(
      selection.current.start,
      selection.current.end,
    );
    insert(`${before}${selected || placeholder}${after}`);
  }
  function openLink() {
    rememberSelection();
    setLabel(
      content.markdown.slice(selection.current.start, selection.current.end),
    );
    setUrl("");
    setDialogError("");
    setModal("link");
  }
  function openMedia() {
    rememberSelection();
    setUrl("");
    setLabel("");
    setCaptions("");
    setMediaKind("image");
    setDialogError("");
    setModal("media");
  }
  async function mutate(action: string, extra: Record<string, unknown> = {}) {
    await queue.current.catch(() => undefined);
    const response = await fetch(`/api/head/posts/${initialPost.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action,
        version: server.current.version,
        ...extra,
      }),
    });
    const data = await response.json();
    if (!response.ok) {
      if (response.status === 409) conflicted.current = true;
      throw new Error(data.error);
    }
    server.current = data;
    setPost(data);
    return data as Post;
  }
  async function preview() {
    setBusy(true);
    setError("");
    setDialogError("");
    try {
      await save();
      if (!playground) await mutate("preview");
      setSchedule("");
      setModal("preview");
    } catch (failure) {
      setError(
        failure instanceof Error
          ? failure.message
          : "Preview could not be opened.",
      );
    } finally {
      setBusy(false);
    }
  }
  async function publish() {
    setBusy(true);
    setDialogError("");
    try {
      await mutate(
        schedule ? "schedule" : "publish",
        schedule ? { scheduledAt: new Date(schedule).toISOString() } : {},
      );
      setModal(null);
      setSaved(
        schedule
          ? "Publication scheduled"
          : post.live
            ? "Article updated"
            : "Article published",
      );
    } catch (failure) {
      setDialogError(
        failure instanceof Error ? failure.message : "Could not publish.",
      );
    } finally {
      setBusy(false);
    }
  }
  async function historyDialog() {
    setBusy(true);
    setError("");
    try {
      await save();
      const response = await fetch(`/api/head/posts/${initialPost.id}`, {
        cache: "no-store",
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setHistory(data.revisions);
      setDialogError("");
      setModal("history");
    } catch (failure) {
      setError(
        failure instanceof Error ? failure.message : "Could not load history.",
      );
    } finally {
      setBusy(false);
    }
  }
  async function upload(file?: File) {
    if (!file) return;
    const max = file.type.startsWith("image/")
      ? 10
      : file.type.startsWith("audio/")
        ? 50
        : file.name.endsWith(".vtt")
          ? 1
          : 100;
    if (file.size > max * 1024 * 1024) {
      setDialogError(`File exceeds the ${max} MB limit.`);
      return;
    }
    setProgress(0);
    setDialogError("");
    try {
      await save();
      const result = await new Promise<{ url: string; kind: string }>(
        (resolve, reject) => {
          const request = new XMLHttpRequest();
          request.open("POST", `/api/head/posts/${initialPost.id}/media`);
          request.timeout = 120000;
          request.upload.onprogress = (event) => {
            if (event.lengthComputable)
              setProgress(Math.round((event.loaded / event.total) * 100));
          };
          request.onerror = () =>
            reject(
              new Error("Upload failed. Check your connection and retry."),
            );
          request.ontimeout = () =>
            reject(
              new Error(
                "Upload timed out. Try a smaller file or an external URL.",
              ),
            );
          request.onload = () => {
            try {
              const value = JSON.parse(request.responseText);
              request.status < 300
                ? resolve(value)
                : reject(new Error(value.error));
            } catch {
              reject(new Error("Upload failed. Please retry."));
            }
          };
          const form = new FormData();
          form.append("file", file);
          request.send(form);
        },
      );
      if (result.kind === "captions") setCaptions(result.url);
      else {
        setUrl(result.url);
        if (mediaKind !== "cover") setMediaKind(result.kind);
      }
    } catch (failure) {
      setDialogError(
        failure instanceof Error ? failure.message : "Upload failed.",
      );
    } finally {
      setProgress(null);
    }
  }
  function insertMedia() {
    if (!url || !safeUrl(url) || !label.trim() || !safeUrl(captions)) {
      setDialogError(
        "Add an HTTPS media URL and a descriptive label. Caption URLs must also use HTTPS or a local path.",
      );
      return;
    }
    if (mediaKind === "cover") {
      setContent((previous) => ({ ...previous, cover: url, coverAlt: label }));
      setModal(null);
      return;
    }
    const title =
      mediaKind === "video" && captions
        ? `video ${escapeUrl(captions)}`
        : mediaKind;
    insert(
      mediaKind === "image"
        ? `\n\n![${escapeLabel(label)}](${escapeUrl(url)})\n\n`
        : `\n\n[${escapeLabel(label)}](${escapeUrl(url)} "${title}")\n\n`,
    );
  }
  function downloadDraft() {
    const blob = new Blob(
      [`# ${content.title}\n\n${content.summary}\n\n${content.markdown}`],
      { type: "text/markdown" },
    );
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = objectUrl;
    anchor.download = `${slug || "draft"}.md`;
    anchor.click();
    URL.revokeObjectURL(objectUrl);
  }

  return (
    <main className="head-scope head-admin">
      <div className="head-editor-container">
        {
          <div className="head-version-bar">
            <span>Language versions</span>
            {(["en", "pt"] as const).map((language) => {
              const version = versions.find(
                (item) => item.language === language,
              );
              const name = language === "en" ? "English" : "Português (BR)";
              if (version?.id === post.id)
                return (
                  <span key={language} className="head-current-version">
                    {name} · Editing
                  </span>
                );
              return (
                <button
                  key={language}
                  disabled={busy}
                  onClick={async () => {
                    setBusy(true);
                    setError("");
                    try {
                      await save();
                      if (playground) {
                        window.location.href = `/admin/playground?language=${language}`;
                        return;
                      }
                      let destination = version?.id;
                      if (!destination) {
                        const response = await fetch(
                          `/api/head/posts/${post.id}/translations`,
                          {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ language }),
                          },
                        );
                        const data = await response.json();
                        if (!response.ok) throw new Error(data.error);
                        destination = data.id;
                      }
                      window.location.href = `/admin/posts/${destination}`;
                    } catch (failure) {
                      setError(
                        failure instanceof Error
                          ? failure.message
                          : "Could not open language version.",
                      );
                      setBusy(false);
                    }
                  }}
                >
                  {version
                    ? `${name} · ${version.published ? "Published" : "Draft"}`
                    : `+ Add ${name}`}
                </button>
              );
            })}
            <small>
              {playground
                ? "Each language saves separately in this browser."
                : "Each version publishes independently."}
            </small>
          </div>
        }
        {playground && (
          <div className="head-message">
            Editor playground · Changes stay in this browser. Nothing here
            publishes to HEAD.{" "}
            <Link href="/admin/sign-in" className="underline">
              Sign in to publish.
            </Link>
          </div>
        )}
        <header className="head-editor-top">
          <Link
            href={playground ? "/blog" : "/admin"}
            className="head-icon-button"
            aria-label="Back to stories"
            onClick={(event) => {
              if (signature(content, slug) !== lastSaved.current) {
                event.preventDefault();
                void save()
                  .then(() => {
                    window.location.href = playground ? "/blog" : "/admin";
                  })
                  .catch((failure) => setError(failure.message));
              }
            }}
          >
            <ArrowLeft size={17} />
          </Link>
          <h1>{playground ? "Try your next idea." : "Edit story"}</h1>
          <span className={`head-status ${postStatus(post).toLowerCase()}`}>
            {postStatus(post)}
          </span>
          <span className="head-save-state" role="status">
            {saved}
          </span>
          <div className="head-editor-actions">
            <button
              className="head-icon-button"
              title="Markdown guide"
              aria-label="Markdown guide"
              onClick={() => setModal("help")}
            >
              <HelpCircle size={17} />
            </button>
            {!playground && (
              <button
                className="head-icon-button"
                aria-label="Revision history"
                disabled={busy}
                onClick={() => void historyDialog()}
              >
                <History size={17} />
              </button>
            )}
            <button
              className="head-button secondary"
              disabled={busy}
              onClick={() => void preview()}
            >
              <Eye size={16} /> Preview
            </button>
            {!playground && (
              <button
                className="head-button"
                disabled={busy}
                onClick={() => void preview()}
              >
                {post.live ? "Update" : "Publish"}
              </button>
            )}
          </div>
        </header>
        {error && (
          <div className="head-message error" role="alert">
            {error}{" "}
            <button className="underline" onClick={downloadDraft}>
              Download your draft
            </button>
            {!conflicted.current && (
              <button
                className="underline ml-3"
                onClick={() =>
                  void save().catch((failure) => setError(failure.message))
                }
              >
                Retry save
              </button>
            )}
            {conflicted.current && (
              <button
                className="underline ml-3"
                onClick={() => window.location.reload()}
              >
                Reload saved version
              </button>
            )}
          </div>
        )}
        {post.scheduledAt && (
          <div className="head-message">
            Scheduled for {new Date(post.scheduledAt).toLocaleString()}. Later
            draft edits do not change the scheduled version.{" "}
            <button
              className="underline"
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                try {
                  await save();
                  await mutate("cancel-schedule");
                } catch (failure) {
                  setError(String(failure));
                } finally {
                  setBusy(false);
                }
              }}
            >
              Cancel schedule
            </button>
          </div>
        )}
        {post.live && (
          <p className="head-note mt-4">
            Readers see the published version until you click Update.{" "}
            <Link
              className="underline"
              href={`/blog/${post.slug}`}
              target="_blank"
            >
              View live article ↗
            </Link>
          </p>
        )}
        <label className="sr-only" htmlFor="story-title">
          Story title
        </label>
        <input
          id="story-title"
          className="head-editor-title"
          placeholder="Give your idea a headline…"
          maxLength={160}
          value={content.title}
          onChange={(event) => patch("title", event.target.value)}
        />
        <label className="sr-only" htmlFor="story-summary">
          Short introduction
        </label>
        <textarea
          id="story-summary"
          className="head-editor-summary"
          placeholder="A short introduction. What will readers discover?"
          maxLength={400}
          value={content.summary}
          onChange={(event) => patch("summary", event.target.value)}
        />
        <details className="head-editor-details">
          <summary>
            <Settings2 size={15} /> Story details{" "}
            <span>
              · {content.category} · {content.language.toUpperCase()} ·{" "}
              {content.authors.join(", ")}
            </span>
          </summary>
          <div className="head-fields">
            <label className="head-field">
              <span>Category</span>
              <select
                className="head-input"
                value={content.category}
                onChange={(event) =>
                  patch("category", event.target.value as Content["category"])
                }
              >
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </label>
            <label className="head-field">
              <span>Article language</span>
              <select
                className="head-input"
                value={content.language}
                disabled={
                  Boolean(post.publishedAt || post.scheduledAt) ||
                  versions.length > 1
                }
                onChange={(event) =>
                  patch("language", event.target.value as Content["language"])
                }
              >
                <option value="en">English</option>
                <option value="pt">Português</option>
              </select>
            </label>
            <label className="head-field full">
              <span>Authors</span>
              <input
                className="head-input"
                value={authors}
                onChange={(event) => {
                  setAuthors(event.target.value);
                  patch(
                    "authors",
                    event.target.value
                      .split(",")
                      .map((author) => author.trim())
                      .filter(Boolean),
                  );
                }}
              />
              <small>
                Separate names with commas. Use TAIL for official announcements.
              </small>
            </label>
            <label className="head-field full">
              <span>Article URL</span>
              <input
                className="head-input"
                value={slug}
                disabled={Boolean(post.publishedAt)}
                onChange={(event) => setSlug(event.target.value)}
              />
              <small>/blog/{slug} · Locked after first publication.</small>
            </label>
            <label className="head-field full">
              <span>Cover image URL (optional)</span>
              <input
                className="head-input"
                value={content.cover}
                onChange={(event) => patch("cover", event.target.value)}
                placeholder="https://…"
              />
            </label>
            <label className="head-field full">
              <span>Cover image description</span>
              <input
                className="head-input"
                value={content.coverAlt}
                onChange={(event) => patch("coverAlt", event.target.value)}
                placeholder="Describe what the image shows"
              />
            </label>
            <label className="head-field">
              <span>Related project or class URL</span>
              <input
                className="head-input"
                value={content.relatedUrl}
                onChange={(event) => patch("relatedUrl", event.target.value)}
                placeholder="/projects"
              />
            </label>
            <label className="head-field">
              <span>Related link label</span>
              <input
                className="head-input"
                value={content.relatedLabel}
                onChange={(event) => patch("relatedLabel", event.target.value)}
                placeholder="Explore the project"
              />
            </label>
          </div>
          {post.live && !playground && (
            <button
              className="head-button danger"
              disabled={busy}
              onClick={() => {
                setDialogError("");
                setModal("unpublish");
              }}
            >
              Unpublish article
            </button>
          )}
        </details>
        <div className="head-mobile-mode" role="group" aria-label="Editor view">
          <button
            aria-pressed={mode === "write"}
            onClick={() => setMode("write")}
          >
            Write
          </button>
          <button
            aria-pressed={mode === "preview"}
            onClick={() => setMode("preview")}
          >
            Preview
          </button>
        </div>
        <div
          className="head-editor-toolbar"
          role="toolbar"
          aria-label="Markdown formatting"
        >
          <button
            aria-label="Heading"
            title="Heading"
            onClick={() => format("\n## ", "\n", "Heading")}
          >
            <Heading2 size={17} />
          </button>
          <button
            aria-label="Bold"
            title="Bold"
            onClick={() => format("**", "**")}
          >
            <Bold size={16} />
          </button>
          <button
            aria-label="Italic"
            title="Italic"
            onClick={() => format("*", "*")}
          >
            <Italic size={16} />
          </button>
          <button
            aria-label="Insert link"
            title="Link · Cmd/Ctrl+K"
            onClick={openLink}
          >
            <Link2 size={17} />
          </button>
          <button
            aria-label="Insert media"
            title="Images, video, and audio"
            onClick={openMedia}
          >
            <ImagePlus size={17} />
          </button>
          <button
            aria-label="Bulleted list"
            onClick={() => format("\n- ", "\n", "List item")}
          >
            <List size={17} />
          </button>
          <button
            aria-label="Quote"
            onClick={() => format("\n> ", "\n", "Quote")}
          >
            <Quote size={17} />
          </button>
          <button
            aria-label="Code block"
            onClick={() => format("\n```\n", "\n```\n", "code")}
          >
            <Code size={17} />
          </button>
          <span className="head-toolbar-right">
            Markdown <Check size={13} />
          </span>
        </div>
        <div className="head-editor-split" data-mode={mode}>
          <section className="head-editor-pane" aria-label="Write Markdown">
            <div className="head-pane-heading">
              <span>Write</span>
              <span>Markdown</span>
            </div>
            <textarea
              ref={textarea}
              className="head-editor-text"
              aria-label="Article Markdown"
              spellCheck={false}
              value={content.markdown}
              onChange={(event) => patch("markdown", event.target.value)}
              onSelect={rememberSelection}
              onKeyDown={(event) => {
                if (
                  (event.metaKey || event.ctrlKey) &&
                  event.key.toLowerCase() === "k"
                ) {
                  event.preventDefault();
                  openLink();
                }
              }}
              placeholder="Start with a thought. Use ## for a heading, **bold** for emphasis, and Cmd/Ctrl+K for a link."
            />
          </section>
          <section
            className="head-preview-pane"
            aria-label="Live article preview"
          >
            <div className="head-pane-heading">
              <span>Preview</span>
              <span>Live</span>
            </div>
            <div
              className="head-preview-content"
              lang={content.language === "pt" ? "pt-BR" : "en"}
            >
              <h2 className="head-preview-title">
                {content.title || "Your story starts here."}
              </h2>
              <p className="head-preview-summary">{content.summary}</p>
              <Markdown content={deferredMarkdown} prefix="editor-" />
            </div>
          </section>
        </div>
        <div className="head-editor-foot">
          <span>
            {content.markdown.trim()
              ? content.markdown.trim().split(/\s+/).length
              : 0}{" "}
            words · Autosaves after you pause
          </span>
          <span>Select text, then Cmd+K / Ctrl+K to add a link</span>
          <button className="underline" onClick={downloadDraft}>
            Download Markdown
          </button>
        </div>

        <EditorDialog
          open={modal === "link"}
          onClose={() => setModal(null)}
          title="Give your words a destination."
          description="Add a link to the selected text."
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (!label.trim() || !url || !safeUrl(url)) {
                setDialogError(
                  "Enter link text and an HTTPS URL or a local path.",
                );
                return;
              }
              insert(`[${escapeLabel(label)}](${escapeUrl(url)})`);
            }}
          >
            <div className="head-fields">
              <label className="head-field full">
                <span>Link text</span>
                <input
                  className="head-input"
                  value={label}
                  onChange={(event) => setLabel(event.target.value)}
                  required
                />
              </label>
              <label className="head-field full">
                <span>Destination URL</span>
                <input
                  className="head-input"
                  autoFocus
                  placeholder="https://…"
                  value={url}
                  onChange={(event) => setUrl(event.target.value)}
                  required
                />
              </label>
            </div>
            {dialogError && (
              <p role="alert" className="head-message error">
                {dialogError}
              </p>
            )}
            <div className="head-dialog-actions">
              <button className="head-button" type="submit">
                Insert link
              </button>
            </div>
          </form>
        </EditorDialog>

        <EditorDialog
          open={modal === "media"}
          onClose={() => {
            if (progress === null) setModal(null);
          }}
          title="More than words."
          description="Add images, sound, or a video. Media never plays automatically."
        >
          <div className="head-fields">
            <label className="head-field">
              <span>Media type</span>
              <select
                className="head-input"
                value={mediaKind}
                onChange={(event) => setMediaKind(event.target.value)}
              >
                <option value="image">Image</option>
                <option value="cover">Cover image</option>
                <option value="audio">Audio</option>
                <option value="video">Video / embed</option>
              </select>
            </label>
            <label className="head-field">
              <span>
                {mediaKind === "image" || mediaKind === "cover"
                  ? "Image description"
                  : "Sample label"}
              </span>
              <input
                className="head-input"
                value={label}
                onChange={(event) => setLabel(event.target.value)}
                placeholder="Describe this media"
              />
            </label>
            <label className="head-field full">
              <span>Media URL</span>
              <input
                className="head-input"
                value={url}
                onChange={(event) => setUrl(event.target.value)}
                placeholder="https://…"
              />
              <small>
                HTTPS files, YouTube links, or Vimeo links. Upload files below
                to use local storage.
              </small>
            </label>
            {mediaKind === "video" && (
              <label className="head-field full">
                <span>Caption file URL (optional)</span>
                <input
                  className="head-input"
                  value={captions}
                  onChange={(event) => setCaptions(event.target.value)}
                  placeholder="https://…/captions.vtt"
                />
                <small>
                  WebVTT captions for uploaded video. Hosted embeds use their
                  own captions.
                </small>
              </label>
            )}
            <label className="head-field full">
              <span>
                <Upload size={14} className="inline mr-2" />
                Upload a file
              </span>
              <input
                type="file"
                className="head-input"
                disabled={playground || progress !== null}
                accept="image/jpeg,image/png,image/webp,image/gif,audio/mpeg,audio/wav,audio/ogg,audio/flac,audio/mp4,video/mp4,video/webm,.vtt"
                onChange={(event) => void upload(event.target.files?.[0])}
              />
              <small>
                Images: 10 MB · Audio: 50 MB · Video: 100 MB · Captions: 1 MB.{" "}
                {playground &&
                  "Uploads require sign-in. Try an external URL here."}
              </small>
            </label>
          </div>
          {progress !== null && (
            <div role="status">
              <progress
                className="head-upload-progress"
                max={100}
                value={progress}
              />
              {progress}% uploaded
            </div>
          )}
          {dialogError && (
            <p role="alert" className="head-message error">
              {dialogError}
            </p>
          )}
          <div className="head-dialog-actions">
            <button
              className="head-button"
              disabled={progress !== null}
              onClick={insertMedia}
            >
              Insert media
            </button>
          </div>
        </EditorDialog>

        <EditorDialog
          open={modal === "preview"}
          onClose={() => {
            if (!busy) setModal(null);
          }}
          title="Ready for readers?"
          description={
            playground
              ? "A full article preview. Playground content stays private in this browser."
              : "Review the article before publishing. Draft changes stay private until you publish or update."
          }
          wide
        >
          <ArticleView
            article={{
              ...content,
              id: post.id,
              slug,
              publishedAt: post.publishedAt || new Date().toISOString(),
              updatedAt: post.updatedAt,
              featured: false,
            }}
            preview
          />
          {!playground && (
            <>
              <label className="head-field">
                <span>
                  <Calendar size={14} className="inline mr-2" />
                  Schedule for later (optional · your local time)
                </span>
                <input
                  className="head-input"
                  type="datetime-local"
                  value={schedule}
                  onChange={(event) => setSchedule(event.target.value)}
                />
              </label>
              {dialogError && (
                <p role="alert" className="head-message error">
                  {dialogError}
                </p>
              )}
              <div className="head-dialog-actions">
                <button
                  className="head-button secondary"
                  disabled={busy}
                  onClick={() => setModal(null)}
                >
                  Keep editing
                </button>
                <button
                  className="head-button"
                  disabled={busy}
                  onClick={() => void publish()}
                >
                  {busy
                    ? "Saving…"
                    : schedule
                      ? "Schedule article"
                      : post.live
                        ? "Update article"
                        : "Publish now"}
                </button>
              </div>
            </>
          )}
        </EditorDialog>

        <EditorDialog
          open={modal === "history"}
          onClose={() => setModal(null)}
          title="Every version has a story."
          description="Restore a previous version into your draft. Your public article stays unchanged until you click Update."
        >
          <div className="head-history-list">
            {history.map((item) => (
              <div key={item.id} className="head-history-item">
                <strong>{item.action}</strong>
                <p>
                  {dateLabel(item.createdAt)} ·{" "}
                  {new Date(item.createdAt).toLocaleTimeString()} · @
                  {item.actor}
                </p>
                <details>
                  <summary>
                    {item.content.title || "Untitled version"} · View content
                  </summary>
                  <pre>{item.content.markdown}</pre>
                </details>
                <button
                  className="head-button secondary"
                  disabled={busy}
                  onClick={async () => {
                    setBusy(true);
                    try {
                      const restored = await mutate("restore", {
                        revisionId: item.id,
                      });
                      setContent(restored.draft);
                      setAuthors(restored.draft.authors.join(", "));
                      lastSaved.current = signature(
                        restored.draft,
                        restored.slug,
                      );
                      setSaved("Previous version restored to draft");
                      setModal(null);
                    } catch (failure) {
                      setDialogError(String(failure));
                    } finally {
                      setBusy(false);
                    }
                  }}
                >
                  Restore to draft
                </button>
              </div>
            ))}
          </div>
          {!history.length && (
            <p className="head-note">
              History appears after the first saved edit.
            </p>
          )}
          {dialogError && (
            <p className="head-message error" role="alert">
              {dialogError}
            </p>
          )}
        </EditorDialog>

        <EditorDialog
          open={modal === "help"}
          onClose={() => setModal(null)}
          title="A little Markdown goes a long way."
          description="Write on the left. See the result on the right."
        >
          <div className="head-help">
            <p>
              <code>## Heading</code> starts a section.
            </p>
            <p>
              <code>**bold**</code> and <code>*italic*</code> add emphasis.
            </p>
            <p>
              <code>[Link text](https://example.com)</code> links words. Select
              text and press Cmd+K / Ctrl+K.
            </p>
            <p>
              <code>![Image description](https://…)</code> adds an image.
            </p>
            <p>
              <code>[Sample label](https://… &quot;audio&quot;)</code> adds an
              audio player.
            </p>
            <p>
              <code>[Video label](https://… &quot;video&quot;)</code> adds an
              uploaded video or YouTube/Vimeo embed.
            </p>
            <p>
              <code>[Video](https://… &quot;video /captions.vtt&quot;)</code>{" "}
              adds captions to a file. Write transcripts beneath recordings.
            </p>
            <p>
              Use the media toolbar to upload files and insert this syntax
              automatically. Raw HTML is not supported.
            </p>
          </div>
        </EditorDialog>

        <EditorDialog
          open={modal === "unpublish"}
          onClose={() => setModal(null)}
          title="Take this story offline?"
          description="Readers will no longer see this article. Your draft, author credits, and revision history remain available."
        >
          {dialogError && (
            <p className="head-message error" role="alert">
              {dialogError}
            </p>
          )}
          <div className="head-dialog-actions">
            <button
              className="head-button secondary"
              onClick={() => setModal(null)}
            >
              Keep published
            </button>
            <button
              className="head-button danger"
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                try {
                  await save();
                  await mutate("unpublish");
                  setModal(null);
                  setSaved("Article unpublished");
                } catch (failure) {
                  setDialogError(String(failure));
                } finally {
                  setBusy(false);
                }
              }}
            >
              Unpublish
            </button>
          </div>
        </EditorDialog>
      </div>
    </main>
  );
}
