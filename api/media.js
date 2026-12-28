import { get } from '@vercel/blob';
import { hasBlobConfig } from './_store.js';

export async function GET(request) {
  if (!hasBlobConfig()) {
    return new Response('Storage not configured', { status: 503 });
  }

  try {
    const url = new URL(request.url);
    const pathname = String(url.searchParams.get('path') || '').trim();

    // Restrict strictly to uploads/ prefix so private data/ & secrets/ can never be read
    if (!pathname || !pathname.startsWith('uploads/') || pathname.includes('..')) {
      return new Response('Forbidden', { status: 403 });
    }

    const ifNoneMatch = request.headers.get('if-none-match') || undefined;
    const result = await get(pathname, {
      access: 'private',
      ifNoneMatch,
    });

    if (!result) {
      return new Response('Not found', { status: 404 });
    }

    if (result.statusCode === 304) {
      return new Response(null, { status: 304 });
    }

    return new Response(result.stream, {
      status: 200,
      headers: {
        'Content-Type': result.blob?.contentType || 'application/octet-stream',
        'Cache-Control': 'public, max-age=31536000, immutable',
        ...(result.blob?.etag ? { ETag: result.blob.etag } : {}),
      },
    });
  } catch (err) {
    console.error('[media]', err);
    return new Response('Not found', { status: 404 });
  }
}
