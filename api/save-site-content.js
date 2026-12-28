import {
  SITE_BLOB_PATH,
  getLiveSiteContent,
  hasBlobConfig,
  jsonResponse,
  writeJsonBlob,
} from './_store.js';

export async function POST(request) {
  if (!hasBlobConfig()) {
    return jsonResponse(503, {
      ok: false,
      error: 'Cloud Blob storage is not connected yet. Connect a Vercel Blob store in Vercel Dashboard.',
    });
  }

  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return jsonResponse(400, { ok: false, error: 'Root JSON must be an object' });
    }

    // Optional partial inquiry append support (from public storefront chatbot / contact form)
    const savedAt = new Date().toISOString();
    parsed.updatedAt = savedAt;

    // Ensure existing inquiries aren't accidentally wiped by a public page save lacking them
    if (!Array.isArray(parsed.inquiries)) {
      const existing = await getLiveSiteContent();
      if (Array.isArray(existing?.inquiries)) parsed.inquiries = existing.inquiries;
      if (!Array.isArray(parsed.orders) && Array.isArray(existing?.orders)) parsed.orders = existing.orders;
    }

    await writeJsonBlob(SITE_BLOB_PATH, parsed);
    return jsonResponse(200, { ok: true, savedAt, mode: 'cloud-blob' });
  } catch (err) {
    console.error('[save-site-content]', err);
    return jsonResponse(400, { ok: false, error: String(err?.message || 'Save failed') });
  }
}
