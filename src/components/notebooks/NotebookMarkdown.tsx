import React from "react";
import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import rehypeKatex from "rehype-katex";

export function NotebookMarkdown({
  content,
  baseUrl,
}: {
  content: string;
  baseUrl: string;
}) {
  return (
    <div className="study-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[
          rehypeRaw,
          rehypeSanitize,
          [rehypeKatex, { strict: false, trust: false }],
        ]}
        urlTransform={(url) => {
          const safe = defaultUrlTransform(url);
          // Figures extracted by sync_notebooks.py are served by this site.
          if (!safe || /^(#|\/images\/notebooks\/)/.test(safe)) return safe;
          try {
            return new URL(safe, baseUrl).href;
          } catch {
            return "";
          }
        }}
        components={{
          table: ({ children }) => (
            <div className="study-table-scroll">
              <table>{children}</table>
            </div>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              target={href?.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
            >
              {children}
            </a>
          ),
          // Notebook images can come from the original authors' external sources.
          img: ({ src, alt }) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src} alt={alt || "Imagem do notebook"} loading="lazy" />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
