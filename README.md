# APIKEY.IM — Global AI API Payout Calculator, 26-Channel Rates & Public AI APIs Hub

🌐 **Live Calculator & Guides:** <https://cattfan.github.io/apikey-im-hub/>  
🚀 **Supplier Registration (Ref `D4E9C4460E04`):** <https://www.apikey.im/register?ref=D4E9C4460E04>  
📣 **Telegram Rate Channel:** <https://t.me/apikeyim> (`@apikeyim`)  
🤖 **24/7 Multilingual Support Bot (EN / 中文 / VI):** <https://t.me/apikeyim_support_bot> (`@apikeyim_support_bot`)  
📸 **Instagram / Threads:** <https://www.instagram.com/apikey.im/> · <https://www.threads.com/@apikey.im>

Zero-runtime static web hub built for **GitHub Pages** and **Cloudflare Pages**.

## Features

- **AI API Payout Calculator (`./index.html`)**: Covers all **26 supplier channels** from `data/state.db` (`rate_ledger`), Quote Settings reminder (`guide-04`), and instant **Tron USDT TRC20** payouts up to **10,000 USDT** (1–2 min).
- **Referral Rewards Calculator**: Implements the exact deterministic sequential supplier-by-supplier accrual formula (`guide-07`: 10% up to 100 USDT/supplier, then 5% Tier 2 unlocked at 1,000 USDT cumulative, non-retroactive, withdrawals preserve eligibility).
- **Public AI & Cloud APIs Cross-Reference (`./data/public_apis_ai.json`)**: Aligned with [`public-apis/public-apis`](https://github.com/public-apis/public-apis) (`Auth` / `HTTPS` / `CORS` taxonomy) so international developers browsing public AI/ML APIs can look up corresponding APIKEY.IM buyback rates.
- **Programmatic SEO & GEO (`./guides/*.html`, `./llms.txt`, `./sitemap.xml`, `./robots.txt`)**: Relative-path static guides for Claude, Vertex AI, Google AI Studio, Azure OpenAI, Claude Max Plan, Gemini Ultra Plan, USDT TRC20 settlements, Referral Rewards, and Public AI APIs.

## Regenerating Data & SEO Pages

```powershell
python scripts/export_web_rates.py
python scripts/build_seo_pages.py --base-url https://your-domain-or-pages-url
```

## Free Static Hosting

### Option A: Cloudflare Pages

1. Connect your GitHub repository in the Cloudflare Pages dashboard.
2. Set **Framework preset** to `None`.
3. Set **Build command** to *(empty)* or `python scripts/export_web_rates.py && python scripts/build_seo_pages.py`.
4. Set **Build output directory** to `web`.
5. Deploy — all assets use relative paths (`./styles.css`, `./app.js`, `./data/rates.json`).

### Option B: GitHub Pages

1. Push the repository to GitHub.
2. Enable **Settings → Pages → Deploy from a branch** (or GitHub Actions uploading the `web/` artifact).
3. All links (`./`, `../`) work cleanly under both custom domains and project subpaths (`https://<user>.github.io/<repo>/`).

## Official Links

- Supplier Registration (Ref `D4E9C4460E04`): <https://www.apikey.im/register?ref=D4E9C4460E04>
- Telegram Channel: <https://t.me/apikeyim> (`@apikeyim`)
