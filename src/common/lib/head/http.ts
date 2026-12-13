import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { HeadError } from "./store";
import { type Language } from "@/common/i18n/dictionaries";
import { DEFAULT_LANGUAGE, detectLanguage } from "@/common/i18n/detect";
import { errorMessage, isErrorKey } from "@/common/i18n/errors";

/** The admin sends `x-tail-lang`; anything else falls back to the default. */
export function requestLanguage(request: Request): Language {
  const header = request.headers.get("x-tail-lang");
  return header ? detectLanguage([header]) : DEFAULT_LANGUAGE;
}

export function verifyOrigin(request: Request) {
  // Next may use an internal hostname in request.url. In local mode, compare
  // against the browser's Host header; production uses the configured origin.
  const requestUrl = new URL(request.url);
  const host = request.headers.get("host") || requestUrl.host;
  const expected = new URL(process.env.NEXTAUTH_URL || `${requestUrl.protocol}//${host}`).origin;
  if (request.headers.get("origin") !== expected)
    throw new HeadError("originNotAllowed", 403);
}
export async function limitedBody(request: Request, limit: number) {
  if (Number(request.headers.get("content-length")) > limit)
    throw new HeadError("tooLarge", 413);
  const reader = request.body?.getReader();
  if (!reader) throw new HeadError("missingBody");
  const parts: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) {
        await reader.cancel();
        throw new HeadError("tooLarge", 413);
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
    throw new HeadError("invalidJson");
  }
}
export function failure(error: unknown, language: Language = DEFAULT_LANGUAGE) {
  if (error instanceof HeadError)
    return NextResponse.json(
      { error: errorMessage(error.key, language, error.params) },
      { status: error.status },
    );
  if (error instanceof ZodError)
    return NextResponse.json(
      {
        // Zod's own wording is not translated: an issue becomes either a known
        // error key or the generic "check this field" message.
        error: error.issues
          .map((issue) =>
            isErrorKey(issue.message)
              ? errorMessage(issue.message, language)
              : errorMessage("invalidField", language, {
                  field: issue.path.join(".") || "?",
                }),
          )
          .join("; "),
      },
      { status: 400 },
    );
  console.error(
    "HEAD request failed",
    error instanceof Error ? error.message : "Unknown error",
  );
  return NextResponse.json(
    { error: errorMessage("unexpected", language) },
    { status: 500 },
  );
}
