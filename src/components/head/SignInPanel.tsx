"use client";
import Link from "next/link";
import { SignIn } from "./AuthButtons";
import { useT } from "@/providers/LanguageProvider";

export function SignInPanel({
  configured,
  organization,
  failed,
}: {
  configured: boolean;
  organization: string;
  failed: boolean;
}) {
  const t = useT();
  return (
    <section className="head-login">
      <Link href="/blog" className="head-wordmark">
        HEAD<span>.</span> <small>{t.blog.masthead.byline}</small>
      </Link>
      <h1>{t.admin.signIn.title}</h1>
      <p>{t.admin.signIn.body.replace("{organization}", organization)}</p>
      {!configured && (
        <div className="head-message">{t.admin.signIn.notConfigured}</div>
      )}
      {failed && (
        <div role="alert" className="head-message error">
          {t.admin.signIn.failed.replace("{organization}", organization)}
        </div>
      )}
      <SignIn configured={configured} />
      <Link href="/admin/playground" className="head-text-link">
        {t.admin.signIn.playground}
      </Link>
      <p className="head-note">{t.admin.signIn.note}</p>
    </section>
  );
}
