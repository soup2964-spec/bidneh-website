# TJKLLC — Official Website for TJK LLC

Zero-build static corporate website for **TJK LLC** (`tjkllc.com`), prepared for free static-asset hosting on **Cloudflare Workers** and structured for Meta Business Verification.

## Files

- `index.html` — Landing page (hero, Chapterfy & TJK Labs overview, editorial split, contact & corporate details)
- `privacy.html` — Privacy Policy for TJK LLC
- `terms.html` — Terms of Service & Legal Notice for TJK LLC
- `404.html` — Branded 404 page
- `styles.css` & `script.js` — Editorial styling, mobile drawer, copy-email helper, mailto composer
- `assets/` — Custom classical oil-painting editorial plates (`hero-art.jpg`, `overview-art.jpg`, `hand-prism.jpg`)
- `wrangler.jsonc`, `.assetsignore`, `_headers` — Cloudflare Workers Static Assets deployment & security headers config
- `site.config.json` & `configure.mjs` — One-command updater for address, phone, domain, email, and Meta Domain Verification tag

## Deploy to Cloudflare

### Option A: Cloudflare Dashboard (Git Auto-Deploy)
1. Go to **Cloudflare Dashboard -> Workers & Pages -> Create -> Workers -> Import a repository**.
2. Select `soup2964-spec/bidneh-website` (branch: `main`).
3. Leave **Build command** blank; **Deploy command**: `npx wrangler deploy`.
4. Click **Save and Deploy** — `wrangler.jsonc` serves the static root with zero build step and `.assetsignore` excludes repo metadata files automatically.

### Option B: CLI Deploy
```bash
npx wrangler deploy
```

### Connecting `tjkllc.com`
1. Add `tjkllc.com` to your Cloudflare account and update nameservers at Register.com to Cloudflare's assigned nameservers.
2. In the Worker's **Settings -> Domains & Routes**, add `tjkllc.com` and `www.tjkllc.com` (or uncomment `routes` in `wrangler.jsonc` and redeploy).
3. Enable **Cloudflare Email Routing** for `contact@tjkllc.com` so you can receive Meta domain verification emails.

## Updating Entity / Meta Verification Details

```bash
node configure.mjs \
  --domain "tjkllc.com" \
  --email "contact@tjkllc.com" \
  --location "Texas, USA" \
  --address "5900 Balcones Drive, Suite 100, Austin, TX 78731" \
  --meta-token "PASTE_META_DOMAIN_VERIFICATION_CODE"
```
