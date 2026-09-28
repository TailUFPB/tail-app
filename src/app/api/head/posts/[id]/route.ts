import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/head/auth";
import { featurePost, getPost, mutatePost, revisions } from "@/lib/head/store";
import { contentSchema } from "@/lib/head/types";
import {
  failure,
  readJson,
  requestLanguage,
  verifyOrigin,
} from "@/lib/head/http";
const schema = z.object({
  action: z.enum([
    "save",
    "preview",
    "publish",
    "schedule",
    "cancel-schedule",
    "unpublish",
    "restore",
  ]),
  version: z.number().int().min(0),
  content: contentSchema.optional(),
  slug: z.string().max(120).optional(),
  scheduledAt: z.string().optional(),
  revisionId: z.string().uuid().optional(),
});
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await requireAdmin();
    return NextResponse.json(
      {
        post: await getPost((await params).id),
        revisions: await revisions((await params).id),
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return failure(error, requestLanguage(request));
  }
}
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    verifyOrigin(request);
    const actor = await requireAdmin();
    return NextResponse.json(
      await mutatePost(
        (await params).id,
        schema.parse(await readJson(request)),
        actor.login,
      ),
    );
  } catch (error) {
    return failure(error, requestLanguage(request));
  }
}
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    verifyOrigin(request);
    await requireAdmin();
    const { featured } = z
      .object({ featured: z.boolean() })
      .parse(await readJson(request));
    await featurePost((await params).id, featured);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return failure(error, requestLanguage(request));
  }
}
