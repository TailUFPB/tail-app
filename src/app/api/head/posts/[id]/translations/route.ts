import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/head/auth";
import { createTranslation } from "@/lib/head/store";
import {
  failure,
  readJson,
  requestLanguage,
  verifyOrigin,
} from "@/lib/head/http";
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    verifyOrigin(request);
    const actor = await requireAdmin();
    const { language } = z
      .object({ language: z.enum(["en", "pt"]) })
      .parse(await readJson(request));
    return NextResponse.json(
      await createTranslation((await params).id, language, actor.login),
      { status: 201 },
    );
  } catch (error) {
    return failure(error, requestLanguage(request));
  }
}
