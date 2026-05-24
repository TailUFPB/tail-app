const DRIVE_THUMBNAIL_RE =
  /^https?:\/\/drive\.google\.com\/thumbnail\?id=([^&]+)/i;

const OPAQUE_BG = "#121212";

/** Requested widths for Google Drive thumbnail (`sz=w…`) URLs. */
export const PROJECT_IMAGE_WIDTH = {
  card: 640,
  detail: 1200,
} as const;

export type ProjectImageVariant = keyof typeof PROJECT_IMAGE_WIDTH;

export { OPAQUE_BG };

function extractDriveFileId(url: string): string | null {
  const match = url.trim().match(DRIVE_THUMBNAIL_RE);
  return match?.[1] ?? null;
}

function driveThumbnailUrl(fileId: string, width?: number): string {
  const base = `https://drive.google.com/thumbnail?id=${fileId}`;
  return width ? `${base}&sz=w${width}` : base;
}

function driveViewUrl(fileId: string): string {
  return `https://drive.google.com/uc?export=view&id=${fileId}`;
}

/**
 * Ordered URLs to try when loading a project image (largest first, then fallbacks).
 */
export function getProjectImageCandidates(
  url: string,
  variant: ProjectImageVariant = "card",
): string[] {
  const trimmed = url?.trim();
  if (!trimmed) return [];

  const fileId = extractDriveFileId(trimmed);
  if (!fileId) return [trimmed];

  const width = PROJECT_IMAGE_WIDTH[variant];
  const candidates = [
    driveThumbnailUrl(fileId, width),
    driveThumbnailUrl(fileId),
    driveViewUrl(fileId),
  ];

  return Array.from(new Set(candidates));
}

export function getProjectImageUrl(
  url: string,
  variant: ProjectImageVariant = "card",
): string {
  const candidates = getProjectImageCandidates(url, variant);
  return candidates[0] ?? url?.trim() ?? "";
}

export function hasProjectImage(url: string) {
  return Boolean(url?.trim());
}
