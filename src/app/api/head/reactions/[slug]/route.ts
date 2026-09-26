import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";
import { failure, readJson, verifyOrigin } from "@/lib/head/http";
import {
  recordShare,
  shareTargets,
  toggleLike,
  VISITOR_COOKIE,
} from "@/lib/head/reactions";

const schema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("like") }),
  z.object({ action: z.literal("share"), target: z.enum(shareTargets) }),
]);

/** Anonymous reader id: lets a visitor unlike, and counts each forward target once. */
export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    verifyOrigin(request);
    const input = schema.parse(await readJson(request));
    const store = await cookies();
    const stored = store.get(VISITOR_COOKIE)?.value;
    const visitor =
      stored && z.string().uuid().safeParse(stored).success
        ? stored
        : randomUUID();
    const { slug } = await params;
    const reactions =
      input.action === "like"
        ? await toggleLike(slug, visitor)
        : await recordShare(slug, visitor, input.target);
    const response = NextResponse.json(reactions, {
      headers: { "Cache-Control": "no-store" },
    });
    response.cookies.set(VISITOR_COOKIE, visitor, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
    });
    return response;
  } catch (error) {
    return failure(error);
  }
}
