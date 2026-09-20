import { unified } from "unified";
import remarkParse from "remark-parse";
import { visit } from "unist-util-visit";
import { toString } from "mdast-util-to-string";
import GithubSlugger from "github-slugger";

export function articleHeadings(markdown: string, prefix = "head-") {
  const headings: { id: string; text: string; level: number }[] = [];
  const slugger = new GithubSlugger();
  visit(unified().use(remarkParse).parse(markdown), "heading", (node) => {
    const text = toString(node);
    const id = `${prefix}${slugger.slug(text)}`;
    if (node.depth === 2 || node.depth === 3)
      headings.push({ id, text, level: node.depth });
  });
  return headings;
}
export function embedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return null;
    if (
      ["youtube.com", "www.youtube.com", "youtu.be"].includes(parsed.hostname)
    ) {
      const id =
        parsed.hostname === "youtu.be"
          ? parsed.pathname.slice(1)
          : parsed.searchParams.get("v") ||
            parsed.pathname.match(/^\/(?:embed|shorts)\/([^/]+)$/)?.[1];
      return id && /^[\w-]{11}$/.test(id)
        ? `https://www.youtube-nocookie.com/embed/${id}`
        : null;
    }
    if (
      ["vimeo.com", "www.vimeo.com", "player.vimeo.com"].includes(
        parsed.hostname,
      )
    ) {
      const id = parsed.pathname.match(/\/(\d+)$/)?.[1];
      return id ? `https://player.vimeo.com/video/${id}` : null;
    }
  } catch {
    /* Not a supported external embed. */
  }
  return null;
}
