"use client";
import { signIn, signOut } from "next-auth/react";
import { Github, LogOut } from "lucide-react";
import { useState } from "react";
export function SignIn({ configured }: { configured: boolean }) {
  const [busy, setBusy] = useState(false);
  return (
    <button
      className="head-button"
      disabled={!configured || busy}
      onClick={() => {
        setBusy(true);
        void signIn("github", { callbackUrl: "/admin" });
      }}
    >
      <Github size={17} />
      {busy ? "Opening GitHub…" : "Continue with GitHub"}
    </button>
  );
}
export function SignOut() {
  return (
    <button
      className="head-icon-button"
      aria-label="Sign out"
      onClick={() => void signOut({ callbackUrl: "/blog" })}
    >
      <LogOut size={16} />
    </button>
  );
}
