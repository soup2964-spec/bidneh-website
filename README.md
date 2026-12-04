# TJKLLC — Official Website for TJK LLC

Super-simple, zero-build static website for **TJK LLC** (`TJKLLC`), structured to make Meta Business Verification smooth and straightforward.

## Files

- `index.html` — Main landing page (hero, entity record, overview, operated products, contact & legal block)
- `privacy.html` — Privacy Policy for TJK LLC
- `terms.html` — Terms of Service & Legal Notice for TJK LLC
- `styles.css` — Minimal Swiss-technical stylesheet (zero frameworks)
- `script.js` — Subtle hero glow, copy-email button, mailto contact composer
- `site.config.json` & `configure.mjs` — One-command updater for your exact LLC address, phone, domain, email, and Meta Domain Verification tag

## Before Submitting to Meta Business Verification

Meta cross-checks your website against your IRS EIN letter / Articles of Organization and Meta Business Portfolio. Update `site.config.json` (or pass CLI flags) and run `node configure.mjs` before deploying:

```bash
node configure.mjs \
  --domain "tjkllc.com" \
  --email "contact@tjkllc.com" \
  --location "Your State, USA" \
  --address "123 Your Registered Street, City, ST 12345, USA" \
  --phone "+1 (555) 123-4567" \
  --meta-token "PASTE_META_DOMAIN_VERIFICATION_CODE"
```

### Quick Meta Checklist

1. **Exact legal name match:** `TJK LLC` is shown in the hero, entity card, footer, Privacy Policy, Terms of Service, and JSON-LD schema.
2. **Exact address & phone match:** Pass the exact registered business address (and phone, if using phone verification) from your LLC formation documents.
3. **Domain verification:** In Meta Business Settings -> Brand Safety & Suitability -> Domains, add your domain and paste the `facebook-domain-verification` token via `--meta-token` (or verify via DNS TXT record).
4. **Domain email:** Set up forwarding for `contact@yourdomain.com` (e.g., free Cloudflare Email Routing) so you can receive Meta's domain-email verification code.

## Preview & Deploy

Preview locally:

```bash
npx serve .
```

Deploy as a static site (zero build step) to **Cloudflare Pages**, **Vercel** (`npx vercel --prod`), or **Netlify**.
