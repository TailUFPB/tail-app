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
import { useLanguage } from "@/providers/LanguageProvider";
import { apiHeaders } from "@/lib/head/client";
import { categoryLabel, statusLabel } from "@/common/i18n/labels";
import type { Dictionary } from "@/common/i18n/dictionaries";
import { ArticleView } from "./ArticleView";
import { EditorDialog } from "./EditorDialog";

type Modal =
  "link" | "media" | "preview" | "history" | "help" | "unpublish" | null;
/* The save state is kept as a key, not as text, so it follows a language
   change instead of freezing in the language it was set in. */
type SaveState = keyof Dictionary["editor"]["saveState"];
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
  const { lang, t } = useLanguage();
  const playgroundStorageKey =
    initialPost.draft.language === "pt"
      ? "head-editor-playground-pt"
      : "head-editor-playground";
  const [post, setPost] = useState(initialPost);
  const [content, setContent] = useState(initialPost.draft);
  const [slug, setSlug] = useState(initialPost.slug);
  const [authors, setAuthors] = useState(initialPost.draft.authors.join(", "));
  const [saved, setSaved] = useState<SaveState>("saved");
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
      setError(t.editor.playgroundRestoreFailed);
    }
    ready.current = true;
  }, [
    playground,
    initialPost.slug,
    playgroundStorageKey,
    t.editor.playgroundRestoreFailed,
  ]);

  const save = useCallback((): Promise<Post> => {
    const snapshot = { ...current.current };
    const task = queue.current
      .catch(() => undefined)
      .then(async () => {
        if (conflicted.current) throw new Error(t.editor.saveState.conflict);
        if (signature(snapshot.content, snapshot.slug) === lastSaved.current)
          return server.current;
        setSaved("saving");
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
            headers: apiHeaders(lang),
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
              ? "savedLocally"
              : "saved"
            : "unsaved",
        );
        setError("");
        return server.current;
      });
    queue.current = task;
    return task;
  }, [
    initialPost.id,
    playground,
    playgroundStorageKey,
    lang,
    t.editor.saveState.conflict,
  ]);

  useEffect(() => {
    if (!ready.current) return;
    if (signature(content, slug) === lastSaved.current) {
      setSaved(playground ? "savedLocally" : "saved");
      return;
    }
    setSaved("unsaved");
    const timeout = setTimeout(() => {
      void save().catch((failure) => {
        setSaved("notSaved");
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
  function format(before: string, after = "", placeholder?: string) {
    rememberSelection();
    const selected = content.markdown.slice(
      selection.current.start,
      selection.current.end,
    );
    insert(
      `${before}${selected || placeholder || t.editor.toolbar.placeholders.text}${after}`,
    );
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
      headers: apiHeaders(lang),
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
        failure instanceof Error ? failure.message : t.editor.failures.preview,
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
      setSaved(schedule ? "scheduled" : post.live ? "updated" : "published");
    } catch (failure) {
      setDialogError(
        failure instanceof Error ? failure.message : t.editor.failures.publish,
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
        headers: apiHeaders(lang, false),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setHistory(data.revisions);
      setDialogError("");
      setModal("history");
    } catch (failure) {
      setError(
        failure instanceof Error ? failure.message : t.editor.failures.history,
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
      setDialogError(
        t.editor.failures.uploadTooLarge.replace("{max}", String(max)),
      );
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
          request.setRequestHeader("x-tail-lang", lang);
          request.timeout = 120000;
          request.upload.onprogress = (event) => {
            if (event.lengthComputable)
              setProgress(Math.round((event.loaded / event.total) * 100));
          };
          request.onerror = () =>
            reject(new Error(t.editor.failures.uploadConnection));
          request.ontimeout = () =>
            reject(new Error(t.editor.failures.uploadTimeout));
          request.onload = () => {
            try {
              const value = JSON.parse(request.responseText);
              request.status < 300
                ? resolve(value)
                : reject(new Error(value.error));
            } catch {
              reject(new Error(t.editor.failures.uploadRetry));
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
        failure instanceof Error ? failure.message : t.editor.failures.upload,
      );
    } finally {
      setProgress(null);
    }
  }
  function insertMedia() {
    if (!url || !safeUrl(url) || !label.trim() || !safeUrl(captions)) {
      setDialogError(t.editor.mediaDialog.invalid);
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
            <span>{t.editor.versions.label}</span>
            {(["en", "pt"] as const).map((language) => {
              const version = versions.find(
                (item) => item.language === language,
              );
              const name = t.labels.languagesLong[language];
              if (version?.id === post.id)
                return (
                  <span key={language} className="head-current-version">
                    {name} · {t.editor.versions.editing}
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
                            headers: apiHeaders(lang),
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
                          : t.editor.versions.failed,
                      );
                      setBusy(false);
                    }
                  }}
                >
                  {version
                    ? `${name} · ${statusLabel(
                        t,
                        version.published ? "Published" : "Draft",
                      )}`
                    : t.editor.versions.add.replace("{language}", name)}
                </button>
              );
            })}
            <small>
              {playground
                ? t.editor.versions.playgroundNote
                : t.editor.versions.note}
            </small>
          </div>
        }
        {playground && (
          <div className="head-message">
            {t.editor.playgroundBanner}{" "}
            <Link href="/admin/sign-in" className="underline">
              {t.editor.playgroundSignIn}
            </Link>
          </div>
        )}
        <header className="head-editor-top">
          <Link
            href={playground ? "/blog" : "/admin"}
            className="head-icon-button"
            aria-label={t.editor.back}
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
          <h1>{playground ? t.editor.titlePlayground : t.editor.titleEdit}</h1>
          <span className={`head-status ${postStatus(post).toLowerCase()}`}>
            {statusLabel(t, postStatus(post))}
          </span>
          <span className="head-save-state" role="status">
            {t.editor.saveState[saved]}
          </span>
          <div className="head-editor-actions">
            <button
              className="head-icon-button"
              title={t.editor.markdownGuide}
              aria-label={t.editor.markdownGuide}
              onClick={() => setModal("help")}
            >
              <HelpCircle size={17} />
            </button>
            {!playground && (
              <button
                className="head-icon-button"
                aria-label={t.editor.revisionHistory}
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
              <Eye size={16} /> {t.editor.preview}
            </button>
            {!playground && (
              <button
                className="head-button"
                disabled={busy}
                onClick={() => void preview()}
              >
                {post.live ? t.editor.update : t.editor.publish}
              </button>
            )}
          </div>
        </header>
        {error && (
          <div className="head-message error" role="alert">
            {error}{" "}
            <button className="underline" onClick={downloadDraft}>
              {t.editor.downloadDraft}
            </button>
            {!conflicted.current && (
              <button
                className="underline ml-3"
                onClick={() =>
                  void save().catch((failure) => setError(failure.message))
                }
              >
                {t.editor.retrySave}
              </button>
            )}
            {conflicted.current && (
              <button
                className="underline ml-3"
                onClick={() => window.location.reload()}
              >
                {t.editor.reloadSaved}
              </button>
            )}
          </div>
        )}
        {post.scheduledAt && (
          <div className="head-message">
            {t.editor.scheduledFor.replace(
              "{when}",
              new Date(post.scheduledAt).toLocaleString(),
            )}{" "}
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
              {t.editor.cancelSchedule}
            </button>
          </div>
        )}
        {post.live && (
          <p className="head-note mt-4">
            {t.editor.liveNote}{" "}
            <Link
              className="underline"
              href={`/blog/${post.slug}`}
              target="_blank"
            >
              {t.editor.viewLive}
            </Link>
          </p>
        )}
        <label className="sr-only" htmlFor="story-title">
          {t.editor.fields.titleLabel}
        </label>
        <input
          id="story-title"
          className="head-editor-title"
          placeholder={t.editor.fields.titlePlaceholder}
          maxLength={160}
          value={content.title}
          onChange={(event) => patch("title", event.target.value)}
        />
        <label className="sr-only" htmlFor="story-summary">
          {t.editor.fields.summaryLabel}
        </label>
        <textarea
          id="story-summary"
          className="head-editor-summary"
          placeholder={t.editor.fields.summaryPlaceholder}
          maxLength={400}
          value={content.summary}
          onChange={(event) => patch("summary", event.target.value)}
        />
        <details className="head-editor-details">
          <summary>
            <Settings2 size={15} /> {t.editor.fields.details}{" "}
            <span>
              · {categoryLabel(t, content.category)} ·{" "}
              {content.language.toUpperCase()} · {content.authors.join(", ")}
            </span>
          </summary>
          <div className="head-fields">
            <label className="head-field">
              <span>{t.editor.fields.category}</span>
              <select
                className="head-input"
                value={content.category}
                onChange={(event) =>
                  patch("category", event.target.value as Content["category"])
                }
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {categoryLabel(t, category)}
                  </option>
                ))}
              </select>
            </label>
            <label className="head-field">
              <span>{t.editor.fields.language}</span>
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
                <option value="en">{t.labels.languages.en}</option>
                <option value="pt">{t.labels.languages.pt}</option>
              </select>
            </label>
            <label className="head-field full">
              <span>{t.editor.fields.authors}</span>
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
              <small>{t.editor.fields.authorsHint}</small>
            </label>
            <label className="head-field full">
              <span>{t.editor.fields.slug}</span>
              <input
                className="head-input"
                value={slug}
                disabled={Boolean(post.publishedAt)}
                onChange={(event) => setSlug(event.target.value)}
              />
              <small>
                /blog/{slug} · {t.editor.fields.slugHint}
              </small>
            </label>
            <label className="head-field full">
              <span>{t.editor.fields.cover}</span>
              <input
                className="head-input"
                value={content.cover}
                onChange={(event) => patch("cover", event.target.value)}
                placeholder="https://…"
              />
            </label>
            <label className="head-field full">
              <span>{t.editor.fields.coverAlt}</span>
              <input
                className="head-input"
                value={content.coverAlt}
                onChange={(event) => patch("coverAlt", event.target.value)}
                placeholder={t.editor.fields.coverAltPlaceholder}
              />
            </label>
            <label className="head-field">
              <span>{t.editor.fields.relatedUrl}</span>
              <input
                className="head-input"
                value={content.relatedUrl}
                onChange={(event) => patch("relatedUrl", event.target.value)}
                placeholder="/projects"
              />
            </label>
            <label className="head-field">
              <span>{t.editor.fields.relatedLabel}</span>
              <input
                className="head-input"
                value={content.relatedLabel}
                onChange={(event) => patch("relatedLabel", event.target.value)}
                placeholder={t.editor.fields.relatedLabelPlaceholder}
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
              {t.editor.fields.unpublish}
            </button>
          )}
        </details>
        <div
          className="head-mobile-mode"
          role="group"
          aria-label={t.editor.toolbar.viewLabel}
        >
          <button
            aria-pressed={mode === "write"}
            onClick={() => setMode("write")}
          >
            {t.editor.toolbar.write}
          </button>
          <button
            aria-pressed={mode === "preview"}
            onClick={() => setMode("preview")}
          >
            {t.editor.toolbar.preview}
          </button>
        </div>
        <div
          className="head-editor-toolbar"
          role="toolbar"
          aria-label={t.editor.toolbar.formatting}
        >
          <button
            aria-label={t.editor.toolbar.heading}
            title={t.editor.toolbar.heading}
            onClick={() =>
              format("\n## ", "\n", t.editor.toolbar.placeholders.heading)
            }
          >
            <Heading2 size={17} />
          </button>
          <button
            aria-label={t.editor.toolbar.bold}
            title={t.editor.toolbar.bold}
            onClick={() => format("**", "**")}
          >
            <Bold size={16} />
          </button>
          <button
            aria-label={t.editor.toolbar.italic}
            title={t.editor.toolbar.italic}
            onClick={() => format("*", "*")}
          >
            <Italic size={16} />
          </button>
          <button
            aria-label={t.editor.toolbar.link}
            title={t.editor.toolbar.linkTitle}
            onClick={openLink}
          >
            <Link2 size={17} />
          </button>
          <button
            aria-label={t.editor.toolbar.media}
            title={t.editor.toolbar.mediaTitle}
            onClick={openMedia}
          >
            <ImagePlus size={17} />
          </button>
          <button
            aria-label={t.editor.toolbar.list}
            onClick={() =>
              format("\n- ", "\n", t.editor.toolbar.placeholders.listItem)
            }
          >
            <List size={17} />
          </button>
          <button
            aria-label={t.editor.toolbar.quote}
            onClick={() =>
              format("\n> ", "\n", t.editor.toolbar.placeholders.quote)
            }
          >
            <Quote size={17} />
          </button>
          <button
            aria-label={t.editor.toolbar.code}
            onClick={() =>
              format("\n```\n", "\n```\n", t.editor.toolbar.placeholders.code)
            }
          >
            <Code size={17} />
          </button>
          <span className="head-toolbar-right">
            {t.editor.toolbar.markdown} <Check size={13} />
          </span>
        </div>
        <div className="head-editor-split" data-mode={mode}>
          <section
            className="head-editor-pane"
            aria-label={t.editor.panes.writeLabel}
          >
            <div className="head-pane-heading">
              <span>{t.editor.toolbar.write}</span>
              <span>{t.editor.toolbar.markdown}</span>
            </div>
            <textarea
              ref={textarea}
              className="head-editor-text"
              aria-label={t.editor.panes.markdownLabel}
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
              placeholder={t.editor.panes.markdownPlaceholder}
            />
          </section>
          <section
            className="head-preview-pane"
            aria-label={t.editor.panes.previewLabel}
          >
            <div className="head-pane-heading">
              <span>{t.editor.toolbar.preview}</span>
              <span>{t.editor.panes.live}</span>
            </div>
            <div
              className="head-preview-content"
              lang={content.language === "pt" ? "pt-BR" : "en"}
            >
              <h2 className="head-preview-title">
                {content.title || t.editor.panes.titleFallback}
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
            {t.editor.foot.words}
          </span>
          <span>{t.editor.foot.hint}</span>
          <button className="underline" onClick={downloadDraft}>
            {t.editor.foot.download}
          </button>
        </div>

        <EditorDialog
          open={modal === "link"}
          onClose={() => setModal(null)}
          title={t.editor.linkDialog.title}
          description={t.editor.linkDialog.description}
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (!label.trim() || !url || !safeUrl(url)) {
                setDialogError(t.editor.linkDialog.invalid);
                return;
              }
              insert(`[${escapeLabel(label)}](${escapeUrl(url)})`);
            }}
          >
            <div className="head-fields">
              <label className="head-field full">
                <span>{t.editor.linkDialog.text}</span>
                <input
                  className="head-input"
                  value={label}
                  onChange={(event) => setLabel(event.target.value)}
                  required
                />
              </label>
              <label className="head-field full">
                <span>{t.editor.linkDialog.url}</span>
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
                {t.editor.linkDialog.insert}
              </button>
            </div>
          </form>
        </EditorDialog>

        <EditorDialog
          open={modal === "media"}
          onClose={() => {
            if (progress === null) setModal(null);
          }}
          title={t.editor.mediaDialog.title}
          description={t.editor.mediaDialog.description}
        >
          <div className="head-fields">
            <label className="head-field">
              <span>{t.editor.mediaDialog.kind}</span>
              <select
                className="head-input"
                value={mediaKind}
                onChange={(event) => setMediaKind(event.target.value)}
              >
                <option value="image">
                  {t.editor.mediaDialog.kinds.image}
                </option>
                <option value="cover">
                  {t.editor.mediaDialog.kinds.cover}
                </option>
                <option value="audio">
                  {t.editor.mediaDialog.kinds.audio}
                </option>
                <option value="video">
                  {t.editor.mediaDialog.kinds.video}
                </option>
              </select>
            </label>
            <label className="head-field">
              <span>
                {mediaKind === "image" || mediaKind === "cover"
                  ? t.editor.mediaDialog.imageDescription
                  : t.editor.mediaDialog.sampleLabel}
              </span>
              <input
                className="head-input"
                value={label}
                onChange={(event) => setLabel(event.target.value)}
                placeholder={t.editor.mediaDialog.describePlaceholder}
              />
            </label>
            <label className="head-field full">
              <span>{t.editor.mediaDialog.url}</span>
              <input
                className="head-input"
                value={url}
                onChange={(event) => setUrl(event.target.value)}
                placeholder="https://…"
              />
              <small>{t.editor.mediaDialog.urlHint}</small>
            </label>
            {mediaKind === "video" && (
              <label className="head-field full">
                <span>{t.editor.mediaDialog.captions}</span>
                <input
                  className="head-input"
                  value={captions}
                  onChange={(event) => setCaptions(event.target.value)}
                  placeholder="https://…/captions.vtt"
                />
                <small>{t.editor.mediaDialog.captionsHint}</small>
              </label>
            )}
            <label className="head-field full">
              <span>
                <Upload size={14} className="inline mr-2" />
                {t.editor.mediaDialog.upload}
              </span>
              <input
                type="file"
                className="head-input"
                disabled={playground || progress !== null}
                accept="image/jpeg,image/png,image/webp,image/gif,audio/mpeg,audio/wav,audio/ogg,audio/flac,audio/mp4,video/mp4,video/webm,.vtt"
                onChange={(event) => void upload(event.target.files?.[0])}
              />
              <small>
                {t.editor.mediaDialog.uploadHint}{" "}
                {playground && t.editor.mediaDialog.uploadPlayground}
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
              {t.editor.mediaDialog.uploaded.replace(
                "{progress}",
                String(progress),
              )}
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
              {t.editor.mediaDialog.insert}
            </button>
          </div>
        </EditorDialog>

        <EditorDialog
          open={modal === "preview"}
          onClose={() => {
            if (!busy) setModal(null);
          }}
          title={t.editor.publishDialog.title}
          description={
            playground
              ? t.editor.publishDialog.descriptionPlayground
              : t.editor.publishDialog.description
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
                  {t.editor.publishDialog.schedule}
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
                  {t.editor.publishDialog.keepEditing}
                </button>
                <button
                  className="head-button"
                  disabled={busy}
                  onClick={() => void publish()}
                >
                  {busy
                    ? t.editor.publishDialog.saving
                    : schedule
                      ? t.editor.publishDialog.scheduleAction
                      : post.live
                        ? t.editor.publishDialog.updateAction
                        : t.editor.publishDialog.publishAction}
                </button>
              </div>
            </>
          )}
        </EditorDialog>

        <EditorDialog
          open={modal === "history"}
          onClose={() => setModal(null)}
          title={t.editor.historyDialog.title}
          description={t.editor.historyDialog.description}
        >
          <div className="head-history-list">
            {history.map((item) => (
              <div key={item.id} className="head-history-item">
                <strong>
                  {t.editor.historyDialog.actions[
                    item.action as keyof typeof t.editor.historyDialog.actions
                  ] ?? item.action}
                </strong>
                <p>
                  {dateLabel(item.createdAt, lang)} ·{" "}
                  {new Date(item.createdAt).toLocaleTimeString()} · @
                  {item.actor}
                </p>
                <details>
                  <summary>
                    {item.content.title || t.editor.historyDialog.untitled} ·{" "}
                    {t.editor.historyDialog.viewContent}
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
                      setSaved("restored");
                      setModal(null);
                    } catch (failure) {
                      setDialogError(String(failure));
                    } finally {
                      setBusy(false);
                    }
                  }}
                >
                  {t.editor.historyDialog.restore}
                </button>
              </div>
            ))}
          </div>
          {!history.length && (
            <p className="head-note">{t.editor.historyDialog.empty}</p>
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
          title={t.editor.helpDialog.title}
          description={t.editor.helpDialog.description}
        >
          <div className="head-help">
            <p>
              <code>## Heading</code> {t.editor.helpDialog.heading}
            </p>
            <p>
              <code>**bold**</code> / <code>*italic*</code>{" "}
              {t.editor.helpDialog.emphasis}
            </p>
            <p>
              <code>[Link text](https://example.com)</code>{" "}
              {t.editor.helpDialog.link}
            </p>
            <p>
              <code>![Image description](https://…)</code>{" "}
              {t.editor.helpDialog.image}
            </p>
            <p>
              <code>[Sample label](https://… &quot;audio&quot;)</code>{" "}
              {t.editor.helpDialog.audio}
            </p>
            <p>
              <code>[Video label](https://… &quot;video&quot;)</code>{" "}
              {t.editor.helpDialog.video}
            </p>
            <p>
              <code>[Video](https://… &quot;video /captions.vtt&quot;)</code>{" "}
              {t.editor.helpDialog.captions}
            </p>
            <p>{t.editor.helpDialog.closing}</p>
          </div>
        </EditorDialog>

        <EditorDialog
          open={modal === "unpublish"}
          onClose={() => setModal(null)}
          title={t.editor.unpublishDialog.title}
          description={t.editor.unpublishDialog.description}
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
              {t.editor.unpublishDialog.keep}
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
                  setSaved("unpublished");
                } catch (failure) {
                  setDialogError(String(failure));
                } finally {
                  setBusy(false);
                }
              }}
            >
              {t.editor.unpublishDialog.confirm}
            </button>
          </div>
        </EditorDialog>
      </div>
    </main>
  );
}
