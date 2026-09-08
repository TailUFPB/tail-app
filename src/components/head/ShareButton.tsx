"use client";
import { useState } from "react";
import { Check, Link } from "lucide-react";
export function ShareButton() {
  const [message, setMessage] = useState("");
  return (
    <div className="head-share">
      <button
        type="button"
        className="head-icon-button"
        aria-label="Copy article link"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(window.location.href);
            setMessage("Link copied");
          } catch {
            setMessage("Copy this page’s address to share.");
          }
        }}
      >
        {message === "Link copied" ? <Check size={18} /> : <Link size={18} />}
      </button>
      <span role="status">{message}</span>
    </div>
  );
}
