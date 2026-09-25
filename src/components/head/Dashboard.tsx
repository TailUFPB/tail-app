"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Plus, Star, ArrowUpRight } from "lucide-react";
import { postStatus, dateLabel, type Post } from "@/lib/head/types";
import { UnderlineFilter } from "./UnderlineFilter";
import { useLanguage } from "@/providers/LanguageProvider";
import { statusLabel } from "@/common/i18n/labels";
import { apiHeaders } from "@/lib/head/client";

/* The filter values are the canonical statuses; only their labels translate. */
const ALL = "All posts";
export function Dashboard({ posts }: { posts: Post[] }) {
  const { lang, t } = useLanguage();
  const router = useRouter();
  const [filter, setFilter] = useState(ALL);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function request(url: string, method: string, body?: unknown) {
    setBusy(true);
    setError("");
    try {
      const response = await fetch(url, {
        method,
        headers: apiHeaders(lang),
        body: body ? JSON.stringify(body) : undefined,
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      return data;
    } catch (error) {
      setError(
        error instanceof Error ? error.message : t.admin.dashboard.saveFailed,
      );
      return null;
    } finally {
      setBusy(false);
    }
  }
  const visible = posts.filter(
    (post) => filter === ALL || postStatus(post) === filter,
  );
  return (
    <>
      <div className="head-admin-heading">
        <div>
          <span className="head-eyebrow">{t.admin.dashboard.eyebrow}</span>
          <h1>{t.admin.dashboard.title}</h1>
          <p>{t.admin.dashboard.subtitle}</p>
        </div>
        <button
          className="head-button"
          disabled={busy}
          onClick={async () => {
            const post = await request("/api/head/posts", "POST");
            if (post) router.push(`/admin/posts/${post.id}`);
          }}
        >
          <Plus size={16} /> {t.admin.dashboard.newPost}
        </button>
      </div>
      {error && (
        <div role="alert" className="head-message error">
          {error}
        </div>
      )}
      <UnderlineFilter
        label={t.admin.dashboard.filterLabel}
        options={[ALL, "Draft", "Published", "Scheduled"].map((option) => ({
          value: option,
          label: option === ALL ? t.labels.allPosts : statusLabel(t, option),
        }))}
        value={filter}
        onChange={setFilter}
      />
      {visible.length ? (
        <div className="head-table-scroll">
          <table className="head-admin-table">
            <thead>
              <tr>
                <th>{t.admin.dashboard.columnPost}</th>
                <th>{t.admin.dashboard.columnStatus}</th>
                <th className="head-hide-mobile">
                  {t.admin.dashboard.columnSaved}
                </th>
                <th>
                  <span className="sr-only">
                    {t.admin.dashboard.columnActions}
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {visible.map((post) => (
                <tr key={post.id}>
                  <td>
                    <Link href={`/admin/posts/${post.id}`}>
                      <strong>
                        {post.draft.title || t.admin.dashboard.untitled}
                      </strong>
                      <small>
                        {post.draft.category} ·{" "}
                        {post.draft.language.toUpperCase()}
                        {post.draft.demo
                          ? ` · ${t.admin.dashboard.sample}`
                          : ""}
                      </small>
                    </Link>
                  </td>
                  <td>
                    <span
                      className={`head-status ${postStatus(post).toLowerCase()}`}
                    >
                      {statusLabel(t, postStatus(post))}
                    </span>
                    {post.live &&
                      JSON.stringify(post.live) !==
                        JSON.stringify(post.draft) && (
                        <small>{t.admin.dashboard.unpublishedEdits}</small>
                      )}
                  </td>
                  <td className="head-hide-mobile">
                    {dateLabel(post.savedAt, lang)}
                  </td>
                  <td>
                    <div className="head-table-actions">
                      {post.live && (
                        <button
                          className="head-icon-button"
                          disabled={busy}
                          aria-label={(post.featured
                            ? t.admin.dashboard.unfeature
                            : t.admin.dashboard.feature
                          ).replace("{title}", post.draft.title)}
                          onClick={async () => {
                            if (
                              await request(
                                `/api/head/posts/${post.id}`,
                                "PATCH",
                                { featured: !post.featured },
                              )
                            )
                              router.refresh();
                          }}
                        >
                          <Star
                            size={16}
                            fill={post.featured ? "currentColor" : "none"}
                          />
                        </button>
                      )}
                      <Link
                        className="head-text-link"
                        href={`/admin/posts/${post.id}`}
                      >
                        {t.admin.dashboard.edit} <ArrowUpRight size={15} />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="head-empty">
          <span className="head-empty-mark">h.</span>
          <h3>
            {posts.length
              ? t.admin.dashboard.emptyFilteredTitle
              : t.admin.dashboard.emptyTitle}
          </h3>
          <p>{t.admin.dashboard.emptyBody}</p>
        </div>
      )}
    </>
  );
}
