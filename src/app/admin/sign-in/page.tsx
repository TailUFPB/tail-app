import Link from "next/link";
import { redirect } from "next/navigation";
import { authConfigured, currentActor, organization } from "@/lib/head/auth";
import { SignIn } from "@/components/head/AuthButtons";
export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await currentActor()) redirect("/admin");
  const configured = authConfigured();
  const { error } = await searchParams;
  return (
    <main className="head-scope head-admin">
      <div className="head-container">
        <section className="head-login">
          <Link href="/blog" className="head-wordmark">
            HEAD<span>.</span> <small>by TAIL</small>
          </Link>
          <h1>A space for your next idea.</h1>
          <p>
            Sign in with your personal GitHub account. {organization} owners
            manage access; other organization members need an invitation to the
            editorial team.
          </p>
          {!configured && (
            <div className="head-message">
              Publishing sign-in is not connected yet. You can explore the
              editor playground below.
            </div>
          )}
          {error && (
            <div role="alert" className="head-message error">
              Sign-in could not be completed. Use an approved organization
              account and grant access to {organization} on GitHub.
            </div>
          )}
          <SignIn configured={configured} />
          <Link href="/admin/playground" className="head-text-link">
            Try the editor playground ↗
          </Link>
          <p className="head-note">Reading HEAD never requires an account.</p>
        </section>
      </div>
    </main>
  );
}
