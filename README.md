# Tiger Gym Equipment Supplier

Official unified website and integrated Admin CMS for **Tiger Gym Equipment Supplier** (Nairobi, Kenya) — commercial & home gym equipment supplier across Kenya & East Africa.

- **Live Website (GitHub Pages):** https://danteltiger1-oss.github.io/Tigergym/
- **Phone / WhatsApp:** +254 769 089 673
- **Email:** danteltiger1@gmail.com
- **Showroom:** Mombasa Road Commercial Hub, Nairobi, Kenya

## Features
- **Single Unified Site with Light/Dark Toggle** — Light-first design with persistent dark mode switch (`theme-toggle.js`)
- **Live Equipment Catalog & Quote Cart** (`/product`, `/cart`) with search, category filter, KSh pricing, and instant WhatsApp quote handoff
- **Realistic Multi-Turn Sales Concierge Chatbot** (`assets/js/tiger-chatbot.js`) that quotes equipment prices, naturally collects customer Name, Phone/WhatsApp, and Email, saves leads directly to Admin Quote Inquiries, and supports optional live Gemini AI (`POST /api/chat` when running `server.py`)
- **Full Admin CMS** (`/admin`) with Quick Edit & CTA, embedded Live Click-to-Edit Visual Editor, All Sections editor, SEO & Privacy Policy editor, Equipment Catalog manager, and Quote Inquiries inbox
- **Clean Extensionless URLs** supported on GitHub Pages, `server.py`, `.htaccess` (Apache), and `_redirects` (Netlify / Cloudflare Pages)

## Running Locally (Full CMS Disk Sync + Optional Gemini AI)
Run the included local Python server (requires Python 3, zero external packages):

```bash
python server.py
```

Or double-click `start-tiger-cms.bat` on Windows.

- **Storefront:** `http://127.0.0.1:8765/`
- **Private Admin Portal:** `http://127.0.0.1:8765/admin`
