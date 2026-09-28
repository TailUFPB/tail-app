import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/head/auth";
import { createPost } from "@/lib/head/store";
import { failure, requestLanguage, verifyOrigin } from "@/lib/head/http";
export async function POST(request: Request) {
  try {
    verifyOrigin(request);
    const actor = await requireAdmin();
    return NextResponse.json(await createPost(actor.login), { status: 201 });
  } catch (error) {
    return failure(error, requestLanguage(request));
  }
}
