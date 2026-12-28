import { get, put } from '@vercel/blob';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export const SITE_BLOB_PATH = 'data/site-content.json';
export const AI_KEY_BLOB_PATH = 'secrets/ai-key.json';

export function hasBlobConfig() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
}

export async function readStaticSiteContent() {
  const filePath = path.join(process.cwd(), 'assets', 'data', 'site-content.json');
  const raw = await readFile(filePath, 'utf8');
  return JSON.parse(raw);
}

async function streamToString(stream) {
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let result = '';
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    result += decoder.decode(value, { stream: true });
  }
  result += decoder.decode();
  return result;
}

export async function readJsonBlob(pathname, fallback = null) {
  if (!hasBlobConfig()) return fallback;
  try {
    const res = await get(pathname, { access: 'private', useCache: false });
    if (!res || res.statusCode !== 200 || !res.stream) return fallback;
    const text = await streamToString(res.stream);
    return JSON.parse(text);
  } catch (err) {
    const msg = String(err?.message || err || '');
    if (/not\s*found|404|BlobNotFoundError/i.test(msg)) return fallback;
    console.error(`[blob-read] ${pathname}:`, msg);
    return fallback;
  }
}

export async function writeJsonBlob(pathname, data) {
  const body = JSON.stringify(data, null, 2) + '\n';
  return put(pathname, body, {
    access: 'private',
    allowOverwrite: true,
    addRandomSuffix: false,
    contentType: 'application/json; charset=utf-8',
  });
}

export async function getLiveSiteContent() {
  const fromBlob = await readJsonBlob(SITE_BLOB_PATH, null);
  if (fromBlob && typeof fromBlob === 'object') return fromBlob;
  return readStaticSiteContent();
}

export async function getGeminiApiKey() {
  const envKey = String(process.env.GEMINI_API_KEY || '').trim();
  if (envKey) return envKey;
  const saved = await readJsonBlob(AI_KEY_BLOB_PATH, null);
  return String(saved?.geminiApiKey || '').trim();
}

export function jsonResponse(status, payload, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      ...extraHeaders,
    },
  });
}
