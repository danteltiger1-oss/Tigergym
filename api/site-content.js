import { getLiveSiteContent, jsonResponse } from './_store.js';

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const scope = url.searchParams.get('scope');
    const data = await getLiveSiteContent();

    if (scope === 'admin') {
      return jsonResponse(200, data);
    }

    // Strip private leads/orders on public storefront requests
    const safe = { ...data };
    delete safe.inquiries;
    delete safe.orders;
    return jsonResponse(200, safe);
  } catch (err) {
    console.error('[site-content]', err);
    return jsonResponse(500, { ok: false, error: 'Failed to load site content' });
  }
}
