import { getGeminiApiKey, getLiveSiteContent, jsonResponse } from './_store.js';

export async function POST(request) {
  try {
    const body = await request.json();
    const userMsg = String(body?.message || '').trim();
    const prevId = body?.previousInteractionId || null;
    const lead = body?.lead && typeof body.lead === 'object' ? body.lead : {};

    if (!userMsg) {
      return jsonResponse(400, { ok: false, error: 'Empty message' });
    }

    const apiKey = await getGeminiApiKey();
    if (!apiKey) {
      return jsonResponse(200, { ok: true, mode: 'local' });
    }

    const site = await getLiveSiteContent();
    const b = site?.branding || {};
    const cat = Array.isArray(site?.catalog) ? site.catalog : [];
    const catLines = cat
      .map(
        (p) =>
          `- ${p.name} (SKU: ${p.sku || ''}, Category: ${p.category || ''}, Price: KSh ${Number(p.price || 0).toLocaleString('en-KE')}, Stock: ${p.stock ?? 0})`
      )
      .join('\n');
    const qaLines = (site?.chatbot?.customQa || [])
      .map((q) => `- Keywords [${q.keywords}]: ${q.answer}`)
      .join('\n');

    const missing = [];
    if (!lead.name) missing.push('name');
    if (!lead.phone) missing.push('phone/WhatsApp number');
    if (!lead.email) missing.push('email address');

    const sysInst =
      `You are the friendly, realistic human sales concierge for ${b.brandName || 'Tiger Gym Equipment Supplier'} in Nairobi, Kenya.\n` +
      `Contact: Phone/WhatsApp ${b.phone || '+254 769 089 673'}, Email ${b.email || 'danteltiger1@gmail.com'}, ` +
      `Showroom: ${b.address || 'Mombasa Road Commercial Hub, Nairobi, Kenya'}, Hours: ${b.hours || 'Mon-Sat 8:00 AM - 6:30 PM'}.\n` +
      `Live Equipment Catalog (prices in KSh):\n${catLines}\n` +
      `Store Knowledge:\n${qaLines}\n` +
      `Current customer details already collected: name=${lead.name || 'unknown'}, phone=${lead.phone || 'unknown'}, email=${lead.email || 'unknown'}, city=${lead.city || 'unknown'}.\n` +
      `Rules: Keep replies concise (2-4 sentences), natural, warm, and genuinely helpful like a real Kenyan gym equipment advisor. ` +
      `Quote exact KSh prices from the catalog above. Never invent products not listed. ` +
      (missing.length
        ? `When the customer asks for a quote, price, order, or setup, naturally ask for ONE missing contact detail at a time (still missing: ${missing.join(', ')}) so our sales team can send a formal proforma invoice.`
        : 'All contact details have been collected; confirm our Nairobi sales desk has received their details and will reach out shortly.');

    const payload = {
      model: 'gemini-helium',
      input: userMsg,
      system_instruction: sysInst,
    };
    if (prevId) payload.previous_interaction_id = prevId;

    const apiRes = await fetch('https://generativelanguage.googleapis.com/v1/interactions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify(payload),
    });

    if (!apiRes.ok) {
      console.error('[chat] Gemini HTTP error:', apiRes.status);
      return jsonResponse(200, { ok: true, mode: 'local', fallbackReason: `HTTP ${apiRes.status}` });
    }

    const resData = await apiRes.json();
    let replyParts = [];
    for (const step of resData?.steps || []) {
      if (step?.type === 'model_output') {
        const parts = (step.content || [])
          .filter((item) => item?.type === 'text' && item?.text)
          .map((item) => item.text);
        if (parts.length) replyParts = parts;
      }
    }

    const replyText = replyParts.join('').trim();
    if (!replyText) {
      return jsonResponse(200, { ok: true, mode: 'local', fallbackReason: 'Empty reply' });
    }

    return jsonResponse(200, {
      ok: true,
      mode: 'gemini',
      reply: replyText,
      interactionId: resData?.id || null,
    });
  } catch (err) {
    console.error('[chat]', err);
    return jsonResponse(200, { ok: true, mode: 'local', fallbackReason: String(err?.message || err) });
  }
}
