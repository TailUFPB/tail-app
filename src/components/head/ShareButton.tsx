"use client";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Check, Link } from "lucide-react";
import { useT } from "@/providers/LanguageProvider";
export function ShareButton() {
  const t = useT();
  const [message, setMessage] = useState("");
  return (
    <div className="relative ml-auto">
      <Button
        type="button"
        variant="outline"
        size="icon"
        aria-label={t.blog.article.copyLink}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(window.location.href);
            setMessage(t.blog.article.linkCopied);
          } catch {
            setMessage(t.blog.article.copyFallback);
          }
        }}
      >
        {message === t.blog.article.linkCopied ? (
          <Check size={18} />
        ) : (
          <Link size={18} />
        )}
      </Button>
      <span
        className="type-caption absolute top-full right-0 w-max max-w-52 text-right"
        role="status"
      >
        {message}
      </span>
    </div>
  );
}
