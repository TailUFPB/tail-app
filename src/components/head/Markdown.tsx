"use client";
import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { Headphones, Play } from "lucide-react";
import { safeUrl } from "@/lib/head/types";
import { embedUrl } from "@/lib/head/markdown";

export function Markdown({
  content,
  prefix = "head-",
}: {
  content: string;
  prefix?: string;
}) {
  return (
    <div className="head-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[[rehypeSlug, { prefix }]]}
        skipHtml
        urlTransform={(url, key) =>
          key === "src" ? (safeUrl(url) ? url : "") : defaultUrlTransform(url)
        }
        components={{
          a({ href = "", title, children }) {
            const [kind, captions] = (title || "").split(/\s+/);
            if (
              (kind === "audio" || kind === "video") &&
              safeUrl(href) &&
              href
            ) {
              const embed = kind === "video" ? embedUrl(href) : null;
              return (
                <span className="head-media-player">
                  <span className="head-player-label">
                    {kind === "audio" ? (
                      <Headphones size={16} />
                    ) : (
                      <Play size={16} />
                    )}
                    {children}
                  </span>
                  {kind === "audio" ? (
                    <audio
                      controls
                      preload="metadata"
                      src={href}
                      aria-label={
                        typeof children === "string" ? children : "Audio sample"
                      }
                    />
                  ) : embed ? (
                    <iframe
                      src={embed}
                      title={
                        typeof children === "string"
                          ? children
                          : "Embedded video"
                      }
                      loading="lazy"
                      allow="fullscreen; picture-in-picture"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                      sandbox="allow-scripts allow-same-origin allow-presentation"
                    />
                  ) : (
                    <video controls preload="metadata" src={href} playsInline>
                      {captions && safeUrl(captions) && (
                        <track
                          kind="captions"
                          src={captions}
                          label="Captions"
                          default
                        />
                      )}
                    </video>
                  )}
                </span>
              );
            }
            return (
              <a
                href={href}
                title={title}
                rel={
                  href.startsWith("https:") ? "noopener noreferrer" : undefined
                }
              >
                {children}
              </a>
            );
          },
          img({ src, alt, title }) {
            if (!src) return null;
            return (
              <span className="head-inline-image">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={alt || ""} loading="lazy" />
                {title && <span className="head-caption">{title}</span>}
              </span>
            );
          },
          table({ children }) {
            return (
              <div className="head-table-scroll">
                <table>{children}</table>
              </div>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
