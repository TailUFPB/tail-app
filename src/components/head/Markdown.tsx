"use client";
import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { Headphones, Play } from "lucide-react";
import { safeUrl } from "@/lib/head/types";
import { embedUrl } from "@/lib/head/markdown";
import { useT } from "@/providers/LanguageProvider";

export function Markdown({
  content,
  prefix = "head-",
}: {
  content: string;
  prefix?: string;
}) {
  const t = useT();
  return (
    <div className="head-prose type-large">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[[rehypeSlug, { prefix }]]}
        skipHtml
        urlTransform={(url, key) =>
          key === "src" ? (safeUrl(url) ? url : "") : defaultUrlTransform(url)
        }
        components={{
          h1: ({ children, id }) => (
            <h2 className="type-h2" id={id}>
              {children}
            </h2>
          ),
          h2: ({ children, id }) => (
            <h2 className="type-h2" id={id}>
              {children}
            </h2>
          ),
          h3: ({ children, id }) => (
            <h3 className="type-h3" id={id}>
              {children}
            </h3>
          ),
          h4: ({ children, id }) => (
            <h4 className="type-h4" id={id}>
              {children}
            </h4>
          ),
          h5: ({ children, id }) => (
            <h5 className="type-h5" id={id}>
              {children}
            </h5>
          ),
          h6: ({ children, id }) => (
            <h6 className="type-h6" id={id}>
              {children}
            </h6>
          ),
          pre: ({ children }) => <pre className="type-small">{children}</pre>,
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
                  <span className="type-label mb-4 flex items-center gap-2">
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
                        typeof children === "string"
                          ? children
                          : t.blog.media.audioFallback
                      }
                    />
                  ) : embed ? (
                    <iframe
                      src={embed}
                      title={
                        typeof children === "string"
                          ? children
                          : t.blog.media.videoFallback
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
                          label={t.blog.media.captions}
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
                {title && (
                  <span className="type-helper mt-3 block text-center">
                    {title}
                  </span>
                )}
              </span>
            );
          },
          table({ children }) {
            return (
              <div className="head-table-scroll">
                <table className="type-small">{children}</table>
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
