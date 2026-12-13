import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/head/auth";
import { HeadError } from "@/lib/head/store";
import { saveMedia } from "@/lib/head/media";
import {
  failure,
  limitedBody,
  requestLanguage,
  verifyOrigin,
} from "@/lib/head/http";
export const runtime = "nodejs";
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    verifyOrigin(request);
    await requireAdmin();
    const bytes = await limitedBody(request, 101 * 1024 * 1024);
    const form = await new Response(new Uint8Array(bytes), {
      headers: { "Content-Type": request.headers.get("content-type") || "" },
    }).formData();
    const file = form.get("file");
    if (!file || typeof file === "string") throw new HeadError("chooseFile");
    return NextResponse.json(
      await saveMedia(
        (await params).id,
        Buffer.from(await file.arrayBuffer()),
        file.name,
      ),
      { status: 201 },
    );
  } catch (error) {
    return failure(error, requestLanguage(request));
  }
}
