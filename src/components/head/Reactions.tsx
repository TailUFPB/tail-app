"use client";
import { useEffect, useRef, useState } from "react";
import {
  Check,
  Facebook,
  Heart,
  Link,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
  Share2,
} from "lucide-react";
import type { Reactions as Counts, ShareTarget } from "@/lib/head/reactions";

const XLogo = () => (
  <svg
    viewBox="0 0 24 24"
    width="17"
    height="17"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
);

function targets(url: string, title: string) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  return [
    {
      id: "whatsapp",
      label: "WhatsApp",
      color: "#25d366",
      icon: <MessageCircle size={18} />,
      href: `https://wa.me/?text=${t}%20${u}`,
    },
    {
      id: "x",
      label: "X",
      color: "#000000",
      icon: <XLogo />,
      href: `https://x.com/intent/post?text=${t}&url=${u}`,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      color: "#0a66c2",
      icon: <Linkedin size={18} />,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
    },
    {
      id: "telegram",
      label: "Telegram",
      color: "#229ed9",
      icon: <Send size={17} />,
      href: `https://t.me/share/url?url=${u}&text=${t}`,
    },
    {
      id: "facebook",
      label: "Facebook",
      color: "#1877f2",
      icon: <Facebook size={18} />,
      href: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
    },
    {
      id: "email",
      label: "Email",
      color: "#3a3d40",
      icon: <Mail size={18} />,
      href: `mailto:?subject=${t}&body=${u}`,
    },
  ] satisfies {
    id: ShareTarget;
    label: string;
    color: string;
    icon: React.ReactNode;
    href: string;
  }[];
}

export function Reactions({
  slug,
  title,
  initial,
}: {
  slug: string;
  title: string;
  initial: Counts;
}) {
  const [counts, setCounts] = useState(initial);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [canUseDevice, setCanUseDevice] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const url = typeof window === "undefined" ? "" : window.location.href;

  useEffect(() => setCanUseDevice(typeof navigator.share === "function"), []);

  useEffect(() => {
    if (!open) return;
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent) {
        if (event.key !== "Escape") return;
        trigger.current?.focus();
      } else if (
        panel.current?.contains(event.target as Node) ||
        trigger.current?.contains(event.target as Node)
      )
        return;
      setOpen(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, [open]);

  async function post(body: object): Promise<Counts | null> {
    try {
      const response = await fetch(
        `/api/head/reactions/${encodeURIComponent(slug)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        },
      );
      return response.ok ? await response.json() : null;
    } catch {
      return null;
    }
  }

  async function like() {
    const previous = counts;
    setCounts({
      ...counts,
      liked: !counts.liked,
      likes: counts.likes + (counts.liked ? -1 : 1),
    });
    setCounts((await post({ action: "like" })) ?? previous);
  }

  // Counting is best effort; the share itself already happened.
  const share = async (target: ShareTarget) => {
    const next = await post({ action: "share", target });
    if (next) setCounts(next);
  };

  return (
    <div className="head-reactions">
      <div className="head-reaction-bar">
        <button
          type="button"
          className="head-reaction"
          aria-pressed={counts.liked}
          aria-label={counts.liked ? "Remove like" : "Like this post"}
          onClick={like}
          data-active={counts.liked || undefined}
        >
          <Heart
            size={17}
            fill={counts.liked ? "currentColor" : "none"}
            aria-hidden="true"
          />
          <span>{counts.likes}</span>
        </button>
        <button
          ref={trigger}
          type="button"
          className="head-reaction"
          aria-expanded={open}
          aria-controls="head-forward-panel"
          aria-label="Forward this post"
          onClick={() => setOpen(!open)}
        >
          <Share2 size={16} aria-hidden="true" />
          <span>{counts.shares}</span>
        </button>
      </div>

      {open && (
        <div
          ref={panel}
          id="head-forward-panel"
          role="dialog"
          aria-label="Forward"
          className="head-forward-panel"
        >
          <p>Forward</p>
          <ul>
            {targets(url, title).map((target) => (
              <li key={target.id}>
                <a
                  href={target.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => share(target.id)}
                >
                  <span style={{ background: target.color }} aria-hidden="true">
                    {target.icon}
                  </span>
                  {target.label}
                </a>
              </li>
            ))}
            {canUseDevice && (
              <li>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.share({ title, url });
                      share("device");
                    } catch {
                      // Closed without sharing.
                    }
                  }}
                >
                  <span style={{ background: "#3a3d40" }} aria-hidden="true">
                    <Share2 size={17} />
                  </span>
                  More
                </button>
              </li>
            )}
          </ul>
          <div className="head-forward-copy">
            <input
              readOnly
              value={url}
              aria-label="Post link"
              onFocus={(e) => e.target.select()}
            />
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(url);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                  share("copy");
                } catch {
                  // The field stays selectable for manual copy.
                }
              }}
            >
              {copied ? (
                <Check size={15} aria-hidden="true" />
              ) : (
                <Link size={15} aria-hidden="true" />
              )}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <span role="status" className="sr-only">
            {copied ? "Link copied" : ""}
          </span>
        </div>
      )}
    </div>
  );
}
