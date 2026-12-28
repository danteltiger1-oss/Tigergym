"""
Tiger Gym Equipment Supplier — Local Static + Clean URL + CMS Persistence Server
Serves this single unified website on http://127.0.0.1:8765 with clean extensionless
URLs (/product, /contact, /privacy-policy, /admin, etc.) and persists Admin CMS edits
and uploaded images directly to disk.
"""
import base64
import datetime
import json
import os
import re
import sys
import threading
import urllib.error
import urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlsplit

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
SECRETS_PATH = os.path.join(ROOT_DIR, ".tiger-secrets.json")
MAX_JSON_BYTES = 8 * 1024 * 1024
MAX_IMG_BYTES = 6 * 1024 * 1024


def load_gemini_api_key() -> str:
    env_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if env_key:
        return env_key
    try:
        if os.path.isfile(SECRETS_PATH):
            with open(SECRETS_PATH, "r", encoding="utf-8") as f:
                data = json.load(f)
                return str(data.get("geminiApiKey", "")).strip()
    except Exception:
        pass
    return ""


def call_gemini_chat(user_msg: str, prev_id: str | None, lead: dict) -> tuple[str, str | None]:
    api_key = load_gemini_api_key()
    if not api_key:
        raise RuntimeError("No Gemini API key configured")

    site_path = os.path.join(ROOT_DIR, "assets", "data", "site-content.json")
    site = {}
    if os.path.isfile(site_path):
        with open(site_path, "r", encoding="utf-8") as f:
            site = json.load(f)

    b = site.get("branding", {})
    cat = site.get("catalog", [])
    cat_lines = "\n".join(
        f"- {p.get('name')} (SKU: {p.get('sku')}, Category: {p.get('category')}, Price: KSh {int(p.get('price', 0)):,}, Stock: {p.get('stock', 0)})"
        for p in cat
    )
    qa_lines = "\n".join(
        f"- Keywords [{q.get('keywords')}]: {q.get('answer')}"
        for q in site.get("chatbot", {}).get("customQa", [])
    )

    missing = []
    if not lead.get("name"):
        missing.append("name")
    if not lead.get("phone"):
        missing.append("phone/WhatsApp number")
    if not lead.get("email"):
        missing.append("email address")

    sys_inst = (
        f"You are the friendly, realistic human sales concierge for {b.get('brandName', 'Tiger Gym Equipment Supplier')} in Nairobi, Kenya.\n"
        f"Contact: Phone/WhatsApp {b.get('phone', '+254 769 089 673')}, Email {b.get('email', 'danteltiger1@gmail.com')}, "
        f"Showroom: {b.get('address', 'Mombasa Road Commercial Hub, Nairobi, Kenya')}, Hours: {b.get('hours', 'Mon-Sat 8:00 AM - 6:30 PM')}.\n"
        f"Live Equipment Catalog (prices in KSh):\n{cat_lines}\n"
        f"Store Knowledge:\n{qa_lines}\n"
        f"Current customer details already collected: name={lead.get('name') or 'unknown'}, "
        f"phone={lead.get('phone') or 'unknown'}, email={lead.get('email') or 'unknown'}, city={lead.get('city') or 'unknown'}.\n"
        "Rules: Keep replies concise (2-4 sentences), natural, warm, and genuinely helpful like a real Kenyan gym equipment advisor. "
        "Quote exact KSh prices from the catalog above. Never invent products not listed. "
        + (f"When the customer asks for a quote, price, order, or setup, naturally ask for ONE missing contact detail at a time (still missing: {', '.join(missing)}) so our sales team can send a formal proforma invoice." if missing else "All contact details have been collected; confirm our Nairobi sales desk has received their details and will reach out shortly.")
    )

    payload = {
        "model": "gemini-helium",
        "input": user_msg,
        "system_instruction": sys_inst,
    }
    if prev_id:
        payload["previous_interaction_id"] = prev_id

    req = urllib.request.Request(
        "https://generativelanguage.googleapis.com/v1/interactions",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "x-goog-api-key": api_key,
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=12) as resp:
        res_data = json.loads(resp.read().decode("utf-8"))

    reply_parts = []
    for step in res_data.get("steps", []):
        if step.get("type") == "model_output":
            parts = []
            for item in step.get("content", []):
                if item.get("type") == "text" and item.get("text"):
                    parts.append(item["text"])
            if parts:
                reply_parts = parts
    reply_text = "".join(reply_parts).strip()
    if not reply_text:
        raise RuntimeError("Empty reply from Gemini API")
    return reply_text, res_data.get("id")


ALLOWED_MIME_EXT = {
    "image/jpeg": ".jpg",
    "image/jpg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
    "image/svg+xml": ".svg",
    "image/gif": ".gif",
}

WRITE_LOCK = threading.Lock()


def write_atomic(target_path: str, data: bytes) -> None:
    os.makedirs(os.path.dirname(target_path), exist_ok=True)
    with WRITE_LOCK:
        tmp_path = f"{target_path}.{threading.get_ident()}.tmp"
        with open(tmp_path, "wb") as f:
            f.write(data)
        os.replace(tmp_path, target_path)


class TigerCmsHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT_DIR, **kwargs)

    def end_headers(self):
        clean = self.path.split("?")[0]
        if clean.endswith((".json", ".js", ".css", ".html", "/")) or "." not in os.path.basename(clean) or clean.startswith("/api/"):
            self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
        super().end_headers()

    def _send_json(self, status: int, payload: dict) -> None:
        raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def _redirect(self, location: str, status: int = 302) -> None:
        self.send_response(status)
        self.send_header("Location", location)
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_GET(self):
        split = urlsplit(self.path)
        clean_path = split.path
        query = ("?" + split.query) if split.query else ""

        if clean_path == "/api/cms-status":
            self._send_json(200, {
                "ok": True,
                "mode": "disk-sync",
                "cleanUrls": True,
                "geminiConfigured": bool(load_gemini_api_key()),
            })
            return

        if clean_path == "/api/site-content":
            site_path = os.path.join(ROOT_DIR, "assets", "data", "site-content.json")
            try:
                with open(site_path, "r", encoding="utf-8") as f:
                    data = json.load(f)
                if "scope=admin" not in query:
                    data.pop("inquiries", None)
                    data.pop("orders", None)
                self._send_json(200, data)
            except Exception as exc:
                self._send_json(500, {"ok": False, "error": str(exc)})
            return

        # Legacy /light_version or /dark_version bookmark redirects
        for legacy in ("/light_version", "/dark_version"):
            if clean_path == legacy or clean_path.startswith(legacy + "/"):
                rest = clean_path[len(legacy):] or "/"
                self._redirect(rest + query)
                return

        # Redirect explicit *.html URLs to clean extensionless URLs
        if clean_path == "/index.html" or clean_path.endswith("/index.html"):
            target = clean_path[:-len("index.html")] or "/"
            self._redirect(target + query)
            return
        if clean_path.endswith(".html"):
            self._redirect(clean_path[:-5] + query)
            return

        if clean_path == "/admin/":
            self._redirect("/admin" + query)
            return

        # Serve <path>.html seamlessly when clean URL has no extension
        stripped = clean_path.rstrip("/")
        if stripped:
            fs_candidate = os.path.normpath(os.path.join(ROOT_DIR, stripped.lstrip("/")))
            if fs_candidate.startswith(ROOT_DIR):
                html_candidate = fs_candidate + ".html"
                if os.path.isfile(html_candidate):
                    self.path = stripped + ".html" + query
                    super().do_GET()
                    return

        super().do_GET()

    def do_POST(self):
        clean_path = self.path.split("?")[0]
        length = int(self.headers.get("Content-Length", "0") or "0")

        if clean_path == "/api/save-site-content":
            if length <= 0 or length > MAX_JSON_BYTES:
                self._send_json(413, {"ok": False, "error": "Payload size out of bounds"})
                return
            try:
                body = self.rfile.read(length)
                parsed = json.loads(body.decode("utf-8"))
                if not isinstance(parsed, dict):
                    raise ValueError("Root JSON must be an object")
                saved_at = datetime.datetime.now(datetime.timezone.utc).isoformat()
                parsed["updatedAt"] = saved_at
                formatted = (json.dumps(parsed, indent=2, ensure_ascii=False) + "\n").encode("utf-8")
                dest = os.path.join(ROOT_DIR, "assets", "data", "site-content.json")
                write_atomic(dest, formatted)
                self._send_json(200, {"ok": True, "savedAt": saved_at})
            except Exception as exc:
                self._send_json(400, {"ok": False, "error": str(exc)})
            return

        if clean_path == "/api/upload-image":
            if length <= 0 or length > MAX_IMG_BYTES * 2:
                self._send_json(413, {"ok": False, "error": "Image too large (max 6 MB)"})
                return
            try:
                body = self.rfile.read(length)
                payload = json.loads(body.decode("utf-8"))
                data_url = str(payload.get("dataUrl", ""))
                orig_name = str(payload.get("filename", "upload"))
                m = re.match(r"^data:(image/[a-zA-Z0-9.+-]+);base64,(.+)$", data_url, re.S)
                if not m:
                    raise ValueError("Invalid image data URL")
                mime = m.group(1).lower()
                if mime not in ALLOWED_MIME_EXT:
                    raise ValueError(f"Unsupported image format: {mime}")
                img_bytes = base64.b64decode(m.group(2))
                if len(img_bytes) > MAX_IMG_BYTES:
                    raise ValueError("Decoded image exceeds 6 MB limit")

                stem = os.path.splitext(os.path.basename(orig_name))[0]
                safe_stem = re.sub(r"[^a-zA-Z0-9_-]+", "-", stem).strip("-").lower() or "image"
                stamp = datetime.datetime.now().strftime("%Y%m%d-%H%M%S")
                ext = ALLOWED_MIME_EXT[mime]
                final_name = f"{safe_stem[:40]}-{stamp}{ext}"
                rel_path = f"assets/images/uploads/{final_name}"
                dest = os.path.join(ROOT_DIR, "assets", "images", "uploads", final_name)
                write_atomic(dest, img_bytes)
                self._send_json(200, {"ok": True, "path": rel_path})
            except Exception as exc:
                self._send_json(400, {"ok": False, "error": str(exc)})
            return

        if clean_path == "/api/save-ai-key":
            if length <= 0 or length > 4096:
                self._send_json(400, {"ok": False, "error": "Invalid key payload"})
                return
            try:
                body = json.loads(self.rfile.read(length).decode("utf-8"))
                key = str(body.get("geminiApiKey", "")).strip()
                write_atomic(SECRETS_PATH, (json.dumps({"geminiApiKey": key}, indent=2) + "\n").encode("utf-8"))
                self._send_json(200, {"ok": True, "configured": bool(key)})
            except Exception as exc:
                self._send_json(400, {"ok": False, "error": str(exc)})
            return

        if clean_path == "/api/chat":
            if length <= 0 or length > 32768:
                self._send_json(400, {"ok": False, "error": "Invalid chat payload"})
                return
            try:
                body = json.loads(self.rfile.read(length).decode("utf-8"))
                user_msg = str(body.get("message", "")).strip()
                prev_id = body.get("previousInteractionId")
                lead = body.get("lead") if isinstance(body.get("lead"), dict) else {}
                if not user_msg:
                    self._send_json(400, {"ok": False, "error": "Empty message"})
                    return
                if not load_gemini_api_key():
                    self._send_json(200, {"ok": True, "mode": "local"})
                    return
                reply, new_id = call_gemini_chat(user_msg, prev_id, lead)
                self._send_json(200, {"ok": True, "mode": "gemini", "reply": reply, "interactionId": new_id})
            except Exception as exc:
                self._send_json(200, {"ok": True, "mode": "local", "fallbackReason": str(exc)})
            return

        self._send_json(404, {"ok": False, "error": "Unknown API endpoint"})

    def log_message(self, fmt, *args):
        sys.stdout.write("[TigerCMS] " + (fmt % args) + "\n")
        sys.stdout.flush()


def main():
    port = int(os.environ.get("PORT", "8765"))
    server = ThreadingHTTPServer(("127.0.0.1", port), TigerCmsHandler)
    print(f"Tiger Gym CMS Server listening on http://127.0.0.1:{port}/")
    print(f"Admin Dashboard: http://127.0.0.1:{port}/admin")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
