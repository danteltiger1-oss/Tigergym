# Tiger Gym Equipment Supplier

Official website and integrated Admin CMS for **Tiger Gym Equipment Supplier** (Nairobi, Kenya) — commercial & home gym equipment supplier across Kenya & East Africa.

- **Phone / WhatsApp:** +254 769 089 673
- **Email:** danteltiger1@gmail.com
- **Showroom:** Mombasa Road Commercial Hub, Nairobi, Kenya

## Features
- **Light-First Design + Persistent Dark/Light Mode Switch**
- **Live Equipment Catalog & Quote Cart** (`light_version/product`, `light_version/cart`) with search, category filter, KSh pricing, and instant WhatsApp quote handoff
- **Realistic Multi-Turn Sales Concierge Chatbot** (`tiger-chatbot.js`) that quotes equipment prices, naturally collects customer Name, Phone/WhatsApp, and Email, saves leads directly to Admin Quote Inquiries, and supports optional live Gemini AI (`POST /api/chat`)
- **Full Admin CMS** (`light_version/admin`) with Quick Edit & CTA, embedded Live Click-to-Edit Visual Editor, All Sections editor, SEO & Privacy Policy editor, Equipment Catalog manager, and Quote Inquiries inbox
- **Clean Extensionless URLs** supported via `server.py`, `.htaccess` (Apache), `_redirects` (Netlify / Cloudflare Pages), and GitHub Pages

## Running Locally (Full CMS Disk Sync + Optional Gemini AI)
Run the included local Python server (requires Python 3, zero external packages):

```bash
python server.py
```

Or double-click `start-tiger-cms.bat` on Windows.

- **Storefront:** `http://127.0.0.1:8765/light_version/`
- **Private Admin Portal:** `http://127.0.0.1:8765/light_version/admin`
