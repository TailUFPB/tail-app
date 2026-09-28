import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/head/auth";
import { grantAdmin, revokeAdmin, HeadError } from "@/lib/head/store";
import {
  failure,
  readJson,
  requestLanguage,
  verifyOrigin,
} from "@/lib/head/http";
export async function POST(request: Request) {
  try {
    verifyOrigin(request);
    const actor = await requireAdmin(true);
    const { login } = z
      .object({
        login: z
          .string()
          .regex(/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/),
      })
      .parse(await readJson(request));
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(login)}`,
      { cache: "no-store", signal: AbortSignal.timeout(8000) },
    );
    if (!response.ok) throw new HeadError("githubUnverified");
    const user = await response.json();
    if (user.type !== "User") throw new HeadError("notAPerson");
    await grantAdmin(String(user.id), user.login, actor.login);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return failure(error, requestLanguage(request));
  }
}
export async function DELETE(request: Request) {
  try {
    verifyOrigin(request);
    await requireAdmin(true);
    const { githubId } = z
      .object({ githubId: z.string().regex(/^\d+$/) })
      .parse(await readJson(request));
    await revokeAdmin(githubId);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return failure(error, requestLanguage(request));
  }
}
