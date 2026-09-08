import Link from "next/link";
import { SignOut } from "./AuthButtons";
import type { Actor } from "@/lib/head/types";
export function AdminShell({
  actor,
  children,
}: {
  actor: Actor;
  children: React.ReactNode;
}) {
  return (
    <main className="head-scope head-admin">
      <div className="head-container">
        <header className="head-admin-top">
          <div>
            <Link href="/admin" className="head-wordmark">
              HEAD<span>.</span>
            </Link>
            <span className="head-note">Editorial workspace</span>
          </div>
          <nav aria-label="Admin navigation">
            <Link href="/admin">Stories</Link>
            {actor.owner && <Link href="/admin/access">Access</Link>}
            <Link href="/blog">View publication ↗</Link>
            <SignOut />
          </nav>
        </header>
        {children}
      </div>
    </main>
  );
}
