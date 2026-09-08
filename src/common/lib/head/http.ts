import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { HeadError } from "./store";

export function verifyOrigin(request: Request) {
  // Next may use an internal hostname in request.url. In local mode, compare
  // against the browser's Host header; production uses the configured origin.
  const requestUrl = new URL(request.url);
  const host = request.headers.get("host") || requestUrl.host;
  const expected = new URL(process.env.NEXTAUTH_URL || `${requestUrl.protocol}//${host}`).origin;
  if (request.headers.get("origin") !== expected)
    throw new HeadError("Request origin not allowed.", 403);
}
export async function limitedBody(request: Request, limit: number) {
  if (Number(request.headers.get("content-length")) > limit)
    throw new HeadError("File or request exceeds the size limit.", 413);
  const reader = request.body?.getReader();
  if (!reader) throw new HeadError("Request body is missing.");
  const parts: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) {
        await reader.cancel();
        throw new HeadError("File or request exceeds the size limit.", 413);
      }
      parts.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  return Buffer.concat(parts);
}
export async function readJson(request: Request) {
  try {
    return JSON.parse((await limitedBody(request, 1_000_000)).toString());
  } catch (error) {
    if (error instanceof HeadError) throw error;
    throw new HeadError("Invalid JSON request.");
  }
}
export function failure(error: unknown) {
  if (error instanceof HeadError)
    return NextResponse.json(
      { error: error.message },
      { status: error.status },
    );
  if (error instanceof ZodError)
    return NextResponse.json(
      {
        error: error.issues
          .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
          .join("; "),
      },
      { status: 400 },
    );
  console.error(
    "HEAD request failed",
    error instanceof Error ? error.message : "Unknown error",
  );
  return NextResponse.json(
    {
      error:
        "Something went wrong. Your last saved version is safe. Try again.",
    },
    { status: 500 },
  );
}
