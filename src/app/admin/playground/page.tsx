import { Editor } from "@/components/head/Editor";
import { demoContent, demoPortugueseContent } from "@/lib/head/demo";
export default async function Playground({
  searchParams,
}: {
  searchParams: Promise<{ language?: string }>;
}) {
  const language = (await searchParams).language === "pt" ? "pt" : "en";
  return (
    <Editor
      key={language}
      playground
      versions={[
        { id: "playground-en", language: "en", published: false },
        { id: "playground-pt", language: "pt", published: false },
      ]}
      initialPost={{
        id: `playground-${language}`,
        slug: "your-next-idea",
        draft: language === "pt" ? demoPortugueseContent : demoContent,
        live: null,
        scheduled: null,
        scheduledAt: null,
        publishedAt: null,
        updatedAt: null,
        savedAt: new Date().toISOString(),
        version: 0,
        previewVersion: null,
        featured: false,
      }}
    />
  );
}
