export const FALLBACK_THUMBNAIL_SVG =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360"><rect width="100%" height="100%" fill="%230f172a"/><text x="50%" y="50%" font-family="sans-serif" font-size="20" fill="%2364748b" text-anchor="middle" dy=".3em">🎬 Video Preview</text></svg>';

/**
 * Extracts a Google Drive file ID from common sharing/direct/thumbnail URL formats:
 * - https://drive.google.com/file/d/FILE_ID/view
 * - https://drive.google.com/open?id=FILE_ID
 * - https://drive.google.com/uc?id=FILE_ID&export=view
 * - https://drive.google.com/thumbnail?id=FILE_ID&sz=w1200
 */
export function extractGoogleDriveFileId(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
    return null;
  }

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();
    if (host !== 'drive.google.com' && host !== 'docs.google.com') {
      return null;
    }

    const pathMatch = parsed.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (pathMatch?.[1]) {
      return pathMatch[1];
    }

    if (
      parsed.pathname === '/open' ||
      parsed.pathname === '/uc' ||
      parsed.pathname === '/thumbnail'
    ) {
      const idParam = parsed.searchParams.get('id')?.trim();
      if (idParam && /^[a-zA-Z0-9_-]+$/.test(idParam)) {
        return idParam;
      }
    }

    return null;
  } catch {
    return null;
  }
}

/**
 * Converts Google Drive sharing/image URLs into a direct thumbnail endpoint;
 * leaves all other URLs or relative paths unchanged.
 */
export function normalizeThumbnailUrl(rawUrl?: string | null): string {
  const trimmed = rawUrl?.trim() ?? '';
  if (!trimmed) return '';

  const driveFileId = extractGoogleDriveFileId(trimmed);
  if (driveFileId) {
    return `https://drive.google.com/thumbnail?id=${driveFileId}&sz=w1200`;
  }

  return trimmed;
}

/**
 * Resolves the display thumbnail URL using the required priority:
 * 1. Explicit custom thumbnail from videos.json (normalized if Google Drive)
 * 2. Automatically extracted YouTube thumbnail
 * 3. Fallback placeholder SVG
 */
export function resolveVideoThumbnail(
  customThumbnail?: string | null,
  extractedThumbnail?: string | null
): string {
  const custom = normalizeThumbnailUrl(customThumbnail);
  if (custom) return custom;

  const extracted = normalizeThumbnailUrl(extractedThumbnail);
  if (extracted) return extracted;

  return FALLBACK_THUMBNAIL_SVG;
}
