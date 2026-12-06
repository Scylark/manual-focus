// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import reportChrome from './integrations/report-chrome.mjs';
import { readdirSync, readFileSync } from 'node:fs';

const SITE = 'https://manual-focus.co.uk';

// lastmod for blog posts, read straight from frontmatter (updated ?? date).
// Answer engines and crawlers use it as a freshness signal, which matters
// for the daily AI briefing posts. Pages without a known date get no
// lastmod rather than a misleading build timestamp.
const blogLastmod = new Map(
  readdirSync('./src/content/blog')
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const src = readFileSync(`./src/content/blog/${f}`, 'utf8');
      const pick = (key) => src.match(new RegExp(`^${key}:\\s*["']?([0-9-]+)`, 'm'))?.[1];
      const date = pick('updated') ?? pick('date');
      return [`${SITE}/blog/${f.replace(/\.md$/, '')}/`, date];
    })
    .filter(([, date]) => date),
);

// Unlisted posts are live but kept out of the sitemap until launch.
const unlistedUrls = new Set(
  readdirSync('./src/content/blog')
    .filter((f) => f.endsWith('.md') && /^unlisted:\s*true\s*$/m.test(readFileSync(`./src/content/blog/${f}`, 'utf8')))
    .map((f) => `${SITE}/blog/${f.replace(/\.md$/, '')}/`),
);
// Pages that are live but not launched yet (they also set noindex).
for (const path of ['/rider-panel/method/']) unlistedUrls.add(`${SITE}${path}`);

// lastmod for static research reports (data collection date).
const reportLastmod = new Map([
  [`${SITE}/reports/ai-shortlist-indoor-cycling/`, '2026-10-19'],
  [`${SITE}/reports/rider-panel/`, '2026-11-10'],
  [`${SITE}/reports/ai-black-friday-2026/`, '2026-11-30'],
  [`${SITE}/reports/the-gravel-opportunity/`, '2026-10-14'],
  [`${SITE}/reports/ai-shortlist-cycling-helmets/`, '2026-12-01'],
  [`${SITE}/reports/google-rank-vs-ai/`, '2026-12-01'],
  [`${SITE}/reports/rider-panel-helmet-launch/`, '2026-12-02'],
  [`${SITE}/reports/ai-vs-athletes-2026/`, '2026-12-02'],
  [`${SITE}/reports/nike-return-to-cycling/`, '2026-12-06'],
]);

// lastmod for Lens playbooks (updatedAt ?? publishedAt), keyed by URL.
const lensLastmod = new Map(
  readdirSync('./src/content/lens')
    .flatMap((stack) =>
      readdirSync(`./src/content/lens/${stack}`)
        .filter((f) => f.endsWith('.md'))
        .map((f) => {
          const src = readFileSync(`./src/content/lens/${stack}/${f}`, 'utf8');
          const pick = (key) => src.match(new RegExp(`^${key}:\\s*["']?([0-9-]+)`, 'm'))?.[1];
          return [`${SITE}/lens/${stack}/${f.replace(/\.md$/, '')}/`, pick('updatedAt') ?? pick('publishedAt')];
        }),
    )
    .filter(([, date]) => date),
);

export default defineConfig({
  site: SITE,
  // GitHub Pages serves dir/index.html and 301-redirects /path to /path/.
  // Setting trailingSlash:'always' makes Astro emit hrefs with the trailing
  // slash so internal links hit the canonical URL directly, skipping the
  // 301 redirect hop that some users perceive as "the link doesn't work."
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [
    // Static reports get the site header and footer after the build (integrations/report-chrome.mjs).
    reportChrome(),
    sitemap({
      // Static research reports in public/ aren't Astro pages, so list the
      // indexable ones here.
      customPages: [`${SITE}/reports/ai-shortlist-indoor-cycling/`, `${SITE}/reports/rider-panel/`, `${SITE}/reports/ai-black-friday-2026/`, `${SITE}/reports/the-gravel-opportunity/`, `${SITE}/reports/ai-shortlist-cycling-helmets/`, `${SITE}/reports/google-rank-vs-ai/`, `${SITE}/reports/rider-panel-helmet-launch/`, `${SITE}/reports/ai-vs-athletes-2026/`, `${SITE}/reports/nike-return-to-cycling/`],
      filter: (page) => !unlistedUrls.has(page),
      serialize(item) {
        const date = blogLastmod.get(item.url) ?? lensLastmod.get(item.url) ?? reportLastmod.get(item.url);
        if (date) item.lastmod = new Date(date).toISOString();
        return item;
      },
    }),
  ],
});
