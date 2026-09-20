import type { Actor } from "@/lib/head/types";
import "next-auth";
import "next-auth/jwt";
declare module "next-auth" {
  interface Session {
    actor: Actor | null;
  }
  interface Profile {
    id?: number;
    login?: string;
  }
}
declare module "next-auth/jwt" {
  interface JWT {
    githubId?: string;
    login?: string;
    githubAccessToken?: string;
    owner?: boolean;
    allowed?: boolean;
  }
}
