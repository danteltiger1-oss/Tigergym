import { put } from '@vercel/blob';
import { hasBlobConfig, jsonResponse } from './_store.js';

const ALLOWED_MIME_EXT = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/svg+xml': '.svg',
  'image/gif': '.gif',
};

const MAX_BYTES = 4 * 1024 * 1024; // 4 MB (fits under Vercel 4.5 MB body cap)

export async function POST(request) {
  if (!hasBlobConfig()) {
    return jsonResponse(503, {
      ok: false,
      error: 'Cloud Blob storage is not connected yet.',
    });
  }

  try {
    const payload = await request.json();
    const dataUrl = String(payload?.dataUrl || '');
    const origName = String(payload?.filename || 'upload');

    const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/s);
    if (!match) {
      return jsonResponse(400, { ok: false, error: 'Invalid image data URL' });
    }

    const mime = match[1].toLowerCase();
    const ext = ALLOWED_MIME_EXT[mime];
    if (!ext) {
      return jsonResponse(400, { ok: false, error: `Unsupported image format: ${mime}` });
    }

    const buffer = Buffer.from(match[2], 'base64');
    if (buffer.byteLength > MAX_BYTES) {
      return jsonResponse(413, { ok: false, error: 'Image exceeds 4 MB upload limit' });
    }

    const stemRaw = origName.replace(/\.[^.]+$/, '');
    const safeStem = stemRaw.replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'image';
    const stamp = new Date().toISOString().replace(/[-:TZ.]/g, '').slice(0, 14);
    const pathname = `uploads/${safeStem.slice(0, 40)}-${stamp}${ext}`;

    await put(pathname, buffer, {
      access: 'private',
      allowOverwrite: true,
      addRandomSuffix: false,
      contentType: mime,
    });

    return jsonResponse(200, {
      ok: true,
      path: `/api/media?path=${encodeURIComponent(pathname)}`,
    });
  } catch (err) {
    console.error('[upload-image]', err);
    return jsonResponse(400, { ok: false, error: String(err?.message || 'Upload failed') });
  }
}
