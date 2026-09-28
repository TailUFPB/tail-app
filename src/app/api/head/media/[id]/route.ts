import { createReadStream } from "node:fs";
import { Readable } from "node:stream";
import { currentActor } from "@/lib/head/auth";
import { getMedia, byteRange } from "@/lib/head/media";
import { failure, requestLanguage } from "@/lib/head/http";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const media = await getMedia((await params).id);
    if (!media.isPublic && !(await currentActor()))
      return new Response("Not found", { status: 404 });
    let range;
    try {
      range = byteRange(request.headers.get("range"), media.size);
    } catch {
      return new Response(null, {
        status: 416,
        headers: { "Content-Range": `bytes */${media.size}` },
      });
    }
    const headers = new Headers({
      "Content-Type": media.mime,
      "Accept-Ranges": "bytes",
      "Content-Length": String(
        range ? range.end - range.start + 1 : media.size,
      ),
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    });
    if (range)
      headers.set(
        "Content-Range",
        `bytes ${range.start}-${range.end}/${media.size}`,
      );
    const stream = Readable.toWeb(
      createReadStream(media.path, range || undefined),
    );
    return new Response(stream as ReadableStream, {
      status: range ? 206 : 200,
      headers,
    });
  } catch (error) {
    return failure(error, requestLanguage(request));
  }
}
