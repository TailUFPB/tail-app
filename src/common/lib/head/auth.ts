import { getServerSession, type NextAuthOptions } from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import { ephemeralDatabase } from "./db";
import { hasPublishingAccess, HeadError } from "./store";
import type { Actor } from "./types";

export const organization = process.env.HEAD_GITHUB_ORG || "TailUFPB";
export const authConfigured = () =>
  Boolean(
    // Never accept posts that would vanish with the function instance.
    !ephemeralDatabase() &&
    process.env.GITHUB_ID &&
    process.env.GITHUB_SECRET &&
    process.env.NEXTAUTH_SECRET,
  );
async function membership(accessToken: string) {
  try {
    const response = await fetch(
      `https://api.github.com/user/memberships/orgs/${encodeURIComponent(organization)}`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: "application/vnd.github+json",
        },
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!response.ok) return null;
    const value = await response.json();
    return value.state === "active" ? (value.role as "admin" | "member") : null;
  } catch {
    return null;
  }
}
export const authOptions: NextAuthOptions = {
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID || "",
      clientSecret: process.env.GITHUB_SECRET || "",
      authorization: { params: { scope: "read:user read:org" } },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  session: { strategy: "jwt", maxAge: 8 * 60 * 60 },
  pages: { signIn: "/admin/sign-in", error: "/admin/sign-in" },
  callbacks: {
    async signIn({ account, profile }) {
      if (!authConfigured() || !account?.access_token || !profile) return false;
      const role = await membership(account.access_token);
      return hasPublishingAccess(role, String(profile.id));
    },
    async jwt({ token, account, profile }) {
      if (account && profile) {
        token.githubId = String(profile.id);
        token.login = String(profile.login);
        token.githubAccessToken = account.access_token;
      }
      // Recheck GitHub membership on every protected request. Fail closed on provider errors.
      const role = token.githubAccessToken
        ? await membership(token.githubAccessToken)
        : null;
      token.owner = role === "admin";
      token.allowed = await hasPublishingAccess(role, token.githubId || "");
      return token;
    },
    async session({ session, token }) {
      session.actor = token.allowed
        ? {
            githubId: token.githubId!,
            login: token.login!,
            owner: Boolean(token.owner),
          }
        : null;
      // Never expose the GitHub access token through /api/auth/session.
      return session;
    },
  },
};
export async function currentActor(): Promise<Actor | null> {
  if (!authConfigured()) return null;
  const session = await getServerSession(authOptions);
  return session?.actor || null;
}
export async function requireAdmin(ownerOnly = false) {
  const actor = await currentActor();
  if (!actor) throw new HeadError("notApproved", 401);
  if (ownerOnly && !actor.owner) throw new HeadError("ownersOnly", 403);
  return actor;
}
