import React from "react";
import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import rehypeKatex from "rehype-katex";

const embeddedPng = /^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/;
const notebookSchema = {
  ...defaultSchema,
  protocols: {
    ...defaultSchema.protocols,
    src: [...(defaultSchema.protocols?.src ?? []), "data"],
  },
};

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
          [rehypeSanitize, notebookSchema],
          [rehypeKatex, { strict: false, trust: false }],
        ]}
        urlTransform={(url, key, node) => {
          if (key === "src" && node.tagName === "img" && embeddedPng.test(url)) return url;
          const safe = defaultUrlTransform(url);
          if (!safe || safe.startsWith("#")) return safe;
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
