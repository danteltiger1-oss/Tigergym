import { AI_KEY_BLOB_PATH, hasBlobConfig, jsonResponse, writeJsonBlob } from './_store.js';

export async function POST(request) {
  if (!hasBlobConfig()) {
    return jsonResponse(503, {
      ok: false,
      error: 'Cloud Blob storage is not connected yet. Set GEMINI_API_KEY in Vercel Environment Variables instead.',
    });
  }

  try {
    const body = await request.json();
    const key = String(body?.geminiApiKey || '').trim();
    await writeJsonBlob(AI_KEY_BLOB_PATH, { geminiApiKey: key });
    return jsonResponse(200, { ok: true, configured: Boolean(key) });
  } catch (err) {
    console.error('[save-ai-key]', err);
    return jsonResponse(400, { ok: false, error: String(err?.message || 'Failed to save API key') });
  }
}
