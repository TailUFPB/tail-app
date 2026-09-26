"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Plus, Star, ArrowUpRight, Heart, Share2 } from "lucide-react";
import { postStatus, dateLabel, type Post } from "@/lib/head/types";
import type { ReactionCounts } from "@/lib/head/reactions";
import { UnderlineFilter } from "./UnderlineFilter";
export function Dashboard({
  posts,
  reactions = {},
}: {
  posts: Post[];
  reactions?: ReactionCounts;
}) {
  const router = useRouter();
  const [filter, setFilter] = useState("All posts");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function request(url: string, method: string, body?: unknown) {
    setBusy(true);
    setError("");
    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : undefined,
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      return data;
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Could not save changes.",
      );
      return null;
    } finally {
      setBusy(false);
    }
  }
  const countOf = (post: Post) =>
    reactions[post.translationKey || post.id] ?? { likes: 0, shares: 0 };
  const visible = posts.filter(
    (post) => filter === "All posts" || postStatus(post) === filter,
  );
  return (
    <>
      <div className="head-admin-heading">
        <div>
          <span className="head-eyebrow">EDITORIAL WORKSPACE</span>
          <h1>Your posts.</h1>
          <p>From a first thought to the next published chapter.</p>
        </div>
        <button
          className="head-button"
          disabled={busy}
          onClick={async () => {
            const post = await request("/api/head/posts", "POST");
            if (post) router.push(`/admin/posts/${post.id}`);
          }}
        >
          <Plus size={16} /> New post
        </button>
      </div>
      {error && (
        <div role="alert" className="head-message error">
          {error}
        </div>
      )}
      <UnderlineFilter
        label="Filter posts by status"
        options={["All posts", "Draft", "Published", "Scheduled"]}
        value={filter}
        onChange={setFilter}
      />
      {visible.length ? (
        <div className="head-table-scroll">
          <table className="head-admin-table">
            <thead>
              <tr>
                <th>Post</th>
                <th>Status</th>
                <th className="head-hide-mobile">Reactions</th>
                <th className="head-hide-mobile">Last saved</th>
                <th>
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {visible.map((post) => (
                <tr key={post.id}>
                  <td>
                    <Link href={`/admin/posts/${post.id}`}>
                      <strong>{post.draft.title || "Untitled post"}</strong>
                      <small>
                        {post.draft.category} ·{" "}
                        {post.draft.language.toUpperCase()}
                        {post.draft.demo ? " · Sample" : ""}
                      </small>
                    </Link>
                  </td>
                  <td>
                    <span
                      className={`head-status ${postStatus(post).toLowerCase()}`}
                    >
                      {postStatus(post)}
                    </span>
                    {post.live &&
                      JSON.stringify(post.live) !==
                        JSON.stringify(post.draft) && (
                        <small>Unpublished edits</small>
                      )}
                  </td>
                  <td className="head-hide-mobile">
                    {post.live ? (
                      <span
                        className="head-reaction-counts"
                        aria-label={`${countOf(post).likes} likes, ${countOf(post).shares} forwards (all languages)`}
                      >
                        <Heart size={13} aria-hidden="true" />
                        {countOf(post).likes}
                        <Share2 size={13} aria-hidden="true" />
                        {countOf(post).shares}
                      </span>
                    ) : (
                      "-"
                    )}
                  </td>
                  <td className="head-hide-mobile">
                    {dateLabel(post.savedAt)}
                  </td>
                  <td>
                    <div className="head-table-actions">
                      {post.live && (
                        <button
                          className="head-icon-button"
                          disabled={busy}
                          aria-label={
                            post.featured
                              ? `Unfeature ${post.draft.title}`
                              : `Feature ${post.draft.title}`
                          }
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
                        Edit <ArrowUpRight size={15} />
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
              ? "No posts in this view."
              : "Every post starts somewhere."}
          </h3>
          <p>Create a post, save a draft, and publish when you’re ready.</p>
        </div>
      )}
    </>
  );
}
