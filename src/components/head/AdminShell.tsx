"use client";
import Link from "next/link";
import { SignOut } from "./AuthButtons";
import type { Actor } from "@/lib/head/types";
import { useT } from "@/providers/LanguageProvider";
export function AdminShell({
  actor,
  children,
}: {
  actor: Actor;
  children: React.ReactNode;
}) {
  const t = useT();
  return (
    <main className="head-scope head-admin">
      <div className="head-container">
        <header className="head-admin-top">
          <div>
            <Link href="/admin" className="head-wordmark">
              HEAD<span>.</span>
            </Link>
            <span className="head-note">{t.admin.shell.workspace}</span>
          </div>
          <nav aria-label={t.admin.shell.navLabel}>
            <Link href="/admin">{t.admin.shell.posts}</Link>
            {actor.owner && (
              <Link href="/admin/access">{t.admin.shell.access}</Link>
            )}
            <Link href="/blog">{t.admin.shell.viewPublication}</Link>
            <SignOut />
          </nav>
        </header>
        {children}
      </div>
    </main>
  );
}
