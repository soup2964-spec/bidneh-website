#!/usr/bin/env node
/**
 * Updates static HTML/XML files for TJKLLC from site.config.json (or CLI flags)
 * so Meta's crawlers & reviewers see your exact LLC details in static HTML.
 *
 * Usage:
 *   1. Edit site.config.json and run: node configure.mjs
 *   2. Or pass flags directly:
 *      node configure.mjs \
 *        --domain tjkllc.com \
 *        --email contact@tjkllc.com \
 *        --location "Wyoming, USA" \
 *        --address "123 Main St, Ste 100, Cheyenne, WY 82001, USA" \
 *        --phone "+1 (307) 555-0199" \
 *        --meta-token "your_meta_verification_code"
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const configPath = path.join(dir, 'site.config.json');

const prev = JSON.parse(fs.readFileSync(configPath, 'utf8'));
const next = { ...prev };

const args = process.argv.slice(2);
for (let i = 0; i < args.length; i++) {
  const key = args[i];
  const val = args[i + 1];
  if (val === undefined) continue;
  if (key === '--domain') next.domain = val.replace(/^https?:\/\//, '').replace(/\/+$/, '');
  if (key === '--email') next.email = val.trim();
  if (key === '--location') next.location = val.trim();
  if (key === '--address') next.address = val.trim();
  if (key === '--phone') next.phone = val.trim();
  if (key === '--meta-token') next.metaDomainVerification = val.trim();
}

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const cleanPhoneHref = (p) => `tel:${p.replace(/[^\d+]/g, '')}`;

function replaceBetween(content, startMarker, endMarker, inner) {
  const re = new RegExp(`${escapeRegex(startMarker)}[\\s\\S]*?${escapeRegex(endMarker)}`, 'g');
  return content.replace(re, `${startMarker}${inner}${endMarker}`);
}

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const files = ['index.html', 'privacy.html', 'terms.html', 'robots.txt', 'sitemap.xml'];

for (const file of files) {
  const fullPath = path.join(dir, file);
  let text = fs.readFileSync(fullPath, 'utf8');

  // Replace previous email & domain cleanly
  if (prev.email && prev.email !== next.email) {
    text = text.split(prev.email).join(next.email);
  }
  if (prev.domain && prev.domain !== next.domain) {
    text = text.split(prev.domain).join(next.domain);
  }

  // Update location & registered address slots
  text = replaceBetween(
    text,
    '<!-- LOCATION_VALUE -->',
    '<!-- /LOCATION_VALUE -->',
    esc(next.location || 'United States')
  );
  text = replaceBetween(
    text,
    '<!-- ADDRESS_VALUE -->',
    '<!-- /ADDRESS_VALUE -->',
    esc(next.address || next.location || 'United States')
  );

  // Update Meta domain verification tag
  const metaInner = next.metaDomainVerification
    ? `\n  <meta name="facebook-domain-verification" content="${esc(next.metaDomainVerification)}" />\n  `
    : `\n  <!-- Meta Domain Verification: run \`node configure.mjs\` or paste Meta's <meta name="facebook-domain-verification" content="..." /> tag here -->\n  `;
  text = replaceBetween(
    text,
    '<!-- META_VERIFICATION_START -->',
    '<!-- META_VERIFICATION_END -->',
    metaInner
  );

  // Update optional phone rows
  const heroPhoneRow = next.phone
    ? `\n            <li class="spec-row">\n              <span class="spec-key">Phone</span>\n              <span class="spec-val"><a href="${cleanPhoneHref(next.phone)}">${esc(next.phone)}</a></span>\n            </li>\n            `
    : '';
  text = replaceBetween(
    text,
    '<!-- OPTIONAL_PHONE_ROW_START -->',
    '<!-- OPTIONAL_PHONE_ROW_END -->',
    heroPhoneRow
  );

  const legalPhoneRow = next.phone
    ? `\n              <li>\n                <span class="k">Business Phone</span>\n                <span class="v"><a href="${cleanPhoneHref(next.phone)}">${esc(next.phone)}</a></span>\n              </li>\n              `
    : '';
  text = replaceBetween(
    text,
    '<!-- OPTIONAL_PHONE_LEGAL_ROW_START -->',
    '<!-- OPTIONAL_PHONE_LEGAL_ROW_END -->',
    legalPhoneRow
  );

  const legalPhoneLine = next.phone
    ? `<strong>Phone:</strong> <a href="${cleanPhoneHref(next.phone)}">${esc(next.phone)}</a><br />\n          `
    : '';
  text = replaceBetween(
    text,
    '<!-- OPTIONAL_PHONE_LEGAL_LINE_START -->',
    '<!-- OPTIONAL_PHONE_LEGAL_LINE_END -->',
    legalPhoneLine
  );

  fs.writeFileSync(fullPath, text, 'utf8');
}

// Keep script.js fallback email in sync
const scriptPath = path.join(dir, 'script.js');
if (prev.email && prev.email !== next.email) {
  const js = fs.readFileSync(scriptPath, 'utf8').split(prev.email).join(next.email);
  fs.writeFileSync(scriptPath, js, 'utf8');
}

fs.writeFileSync(configPath, `${JSON.stringify(next, null, 2)}\n`, 'utf8');
console.log('Updated TJKLLC static site with:', next);
