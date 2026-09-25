"use client";
import { signIn, signOut } from "next-auth/react";
import { Github, LogOut } from "lucide-react";
import { useState } from "react";
import { useT } from "@/providers/LanguageProvider";
export function SignIn({ configured }: { configured: boolean }) {
  const t = useT();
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
      {busy ? t.admin.signIn.opening : t.admin.signIn.continue}
    </button>
  );
}
export function SignOut() {
  const t = useT();
  return (
    <button
      className="head-icon-button"
      aria-label={t.admin.shell.signOut}
      onClick={() => void signOut({ callbackUrl: "/blog" })}
    >
      <LogOut size={16} />
    </button>
  );
}
