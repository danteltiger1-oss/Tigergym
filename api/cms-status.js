import { getGeminiApiKey, hasBlobConfig, jsonResponse } from './_store.js';

export async function GET() {
  try {
    const blobReady = hasBlobConfig();
    const geminiKey = await getGeminiApiKey();
    return jsonResponse(200, {
      ok: true,
      mode: blobReady ? 'cloud-blob' : 'static-fallback',
      cleanUrls: true,
      cloudStorage: blobReady,
      geminiConfigured: Boolean(geminiKey),
    });
  } catch (err) {
    console.error('[cms-status]', err);
    return jsonResponse(200, {
      ok: true,
      mode: 'static-fallback',
      cleanUrls: true,
      cloudStorage: false,
      geminiConfigured: false,
    });
  }
}
