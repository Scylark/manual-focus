#!/usr/bin/env node
// Tells IndexNow (Bing, Copilot, Yandex and other participating engines)
// which pages changed, so AI answers pick up the current version quickly.
// Bing recommends IndexNow alongside the sitemap for exactly this.
//
// Runs after each deploy (see .github/workflows/deploy.yml). It reads the
// live sitemap and submits every URL whose lastmod falls in the last few
// days. Pages without a lastmod are skipped, so a deploy that only touches
// code submits nothing. The key file lives at public/<KEY>.txt.
//
// Usage: node scripts/indexnow.mjs [--days 3] [--dry-run] [url ...]
// Extra URLs on the command line are always included.

const SITE = 'https://manual-focus.co.uk';
const KEY = 'a2914413d060786030250a15f68311f6';

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const daysIdx = args.indexOf('--days');
const days = daysIdx >= 0 ? Number(args[daysIdx + 1]) : 3;
const extra = args.filter((a, i) => a.startsWith('http') && args[i - 1] !== '--days');

const res = await fetch(`${SITE}/sitemap-0.xml`);
if (!res.ok) throw new Error(`Sitemap fetch failed: ${res.status}`);
const xml = await res.text();
const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
const recent = [...xml.matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g)]
  .filter(([, , lastmod]) => lastmod && Date.parse(lastmod) >= cutoff)
  .map(([, loc]) => loc);
const urlList = [...new Set([...recent, ...extra])];

if (!urlList.length) {
  console.log(`No pages changed in the last ${days} days. Nothing to submit.`);
  process.exit(0);
}
console.log(`Submitting ${urlList.length} URL(s):\n${urlList.join('\n')}`);
if (dryRun) process.exit(0);

const ping = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: 'manual-focus.co.uk', key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
// 200 and 202 both mean accepted. Anything else is reported but doesn't fail
// the deploy, because the site is already live by this point.
console.log(`IndexNow answered ${ping.status} ${ping.statusText}`);
