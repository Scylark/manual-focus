// Builds the brand and activation tactics wheel for the post
// src/content/blog/brand-vs-performance-marketing-long-and-short.md.
//   node scripts/tactics-wheel.mjs
// It rewrites everything between the <!-- wheel:start --> and
// <!-- wheel:end --> markers in the post. Edit the CHANNELS data here, not
// the HTML in the post. The wheel is plain SVG and HTML, so the text is
// readable without JavaScript. src/scripts/tactics-wheel.js makes it
// interactive and src/styles/diagrams.css styles it.
//
// Copy rules for every string below: no colons, semicolons or em dashes,
// no "X, Y and Z" lists, and write & as a bare ampersand followed by a space.
import { readFileSync, writeFileSync } from 'node:fs';

const POST = 'src/content/blog/brand-vs-performance-marketing-long-and-short.md';

// The job each tactic does. b = brand building, r = both (brand response),
// a = sales activation, f = fulfilment (captures demand that already exists).
const JOBS = {
  b: 'Brand building',
  r: 'Both jobs',
  a: 'Sales activation',
  f: 'Fulfilment',
};

// Twelve channels, clockwise from TV at the top. The six brand-led channels
// (the last two wrap round to the top left) fill the top half, the four
// activation-led channels the bottom, and the two that do both jobs sit at
// the sides.
const CHANNELS = [
  {
    id: 'tv', label: ['TV &', 'BVOD'], name: 'TV & BVOD', lean: 'b',
    role: 'Buys the widest reach in a single week. Thinkbox data still puts TV first for advertising profit.',
    tactics: [
      ['b', 'Brand film on linear TV', 'Reach and ad recall'],
      ['b', 'BVOD to reach light TV viewers', 'Extra reach beyond linear'],
      ['b', 'Programme sponsorship idents', 'Brand linked to the show'],
      ['r', 'Addressable TV with an offer', 'Response rate plus brand lift'],
    ],
  },
  {
    id: 'video', label: ['ONLINE', 'VIDEO'], name: 'Online video', lean: 'b',
    role: 'YouTube and connected TV bought for reach build memory. Bought for clicks, the same inventory activates.',
    tactics: [
      ['b', 'YouTube reach on TV screens', 'Weekly on-target reach'],
      ['b', 'Six-second bumpers for frequency', 'Frequency and ad recall'],
      ['r', 'Product demo in skippable ads', 'View rate plus brand search'],
      ['a', 'Video ads with a shop link', 'Conversions and cost per sale'],
    ],
  },
  {
    id: 'audio', label: ['AUDIO', 'PODCASTS'], name: 'Audio & podcasts', lean: 'b',
    role: 'Radio buys broad reach. A host read on a trusted podcast can build the brand and sell in the same minute.',
    tactics: [
      ['b', 'National radio campaign', 'Reach and awareness'],
      ['b', 'Branded podcast series', 'Listens and brand association'],
      ['r', 'Host-read podcast ads', 'Code use plus brand search'],
      ['a', 'Promo code in a podcast read', 'Code redemptions'],
    ],
  },
  {
    id: 'ooh', label: ['OUT OF', 'HOME'], name: 'Out of home & cinema', lean: 'b',
    role: 'Posters and cinema reach people you cannot target by data. Posters near the till can also nudge a sale.',
    tactics: [
      ['b', 'Large posters in city centres', 'Reach and awareness'],
      ['b', 'Cinema advertising', 'Reach and ad recall'],
      ['r', 'Posters near stockists', 'Store visits plus recall'],
      ['r', 'Digital screens set off by weather', 'Sales in the trigger window'],
    ],
  },
  {
    id: 'social', label: ['PAID', 'SOCIAL'], name: 'Paid social', lean: 'r',
    role: 'The same platform does both jobs. Optimise for reach to build the brand. Optimise for conversions to activate.',
    tactics: [
      ['b', 'Reach-optimised video', 'Reach and ad recall'],
      ['b', 'Boosted thought leadership for B2B', 'Reach among target accounts'],
      ['a', 'Catalogue and conversion ads', 'Cost per sale'],
      ['a', 'Retargeting site visitors', 'Incremental sales'],
    ],
  },
  {
    id: 'search', label: ['SEARCH'], name: 'Search', lean: 'a',
    role: 'Generic search activates people already in the market. Brand search mostly collects demand your brand work created.',
    tactics: [
      ['a', 'Paid search on category terms', 'New customers per pound'],
      ['a', 'Shopping ads', 'Cost per sale'],
      ['f', 'Paid search on your brand name', 'Sales lost when you pause it'],
      ['r', 'SEO content that answers questions', 'Organic visits plus AI mentions'],
    ],
  },
  {
    id: 'retail', label: ['RETAIL', 'MEDIA'], name: 'Retail media & marketplaces', lean: 'a',
    role: 'Ads where people buy. Close to the sale and easy to measure, so easy to over-fund.',
    tactics: [
      ['a', 'Sponsored product listings', 'Cost per sale on the platform'],
      ['a', 'Shelf displays in shops', 'Sales uplift in those stores'],
      ['a', 'Price promotions and multibuys', 'Profit after the discount'],
      ['r', 'Brand store on a marketplace', 'Repeat buyers and basket size'],
    ],
  },
  {
    id: 'crm', label: ['EMAIL', '& CRM'], name: 'Email, SMS & direct mail', lean: 'a',
    role: 'Talks to people who already know you. Efficient for repeat sales but it cannot find new buyers.',
    tactics: [
      ['r', 'Welcome and onboarding emails', 'Second purchase rate'],
      ['f', 'Abandoned basket reminders', 'Recovered sales'],
      ['a', 'Direct mail to lapsed customers', 'Win-back rate'],
      ['r', 'Loyalty or membership scheme', 'Retention and lifetime value'],
    ],
  },
  {
    id: 'affiliates', label: ['AFFILIATES'], name: 'Affiliates & partners', lean: 'a',
    role: 'Pays on results, which makes it look efficient. Code and cashback sites often take credit for sales that were already happening.',
    tactics: [
      ['f', 'Voucher code sites', 'Incremental sales after the code'],
      ['f', 'Cashback sites', 'Incremental sales after cashback'],
      ['r', 'Review sites and best-of lists', 'Sales plus AI citations'],
      ['r', 'Co-marketing with a partner brand', 'Reach into their customers'],
    ],
  },
  {
    id: 'creators', label: ['CREATORS'], name: 'Creators & community', lean: 'r',
    role: 'A creator borrows trust for you. Long partnerships build memory. One-off posts with a code mostly activate.',
    tactics: [
      ['b', 'Long-term creator partnerships', 'Reach and brand association'],
      ['b', 'Organic posts on your own channels', 'Reach and saves'],
      ['r', 'Club rides and meet-ups', 'Members and word of mouth'],
      ['a', 'Creator posts with a discount code', 'Code redemptions'],
    ],
  },
  {
    id: 'pr', label: ['PR &', 'EARNED'], name: 'PR & earned media', lean: 'b',
    role: 'Binet and Field found fame campaigns about four times as efficient as others. Coverage also feeds what AI assistants say about you.',
    tactics: [
      ['b', 'Fame stunts that people talk about', 'Share of voice and search'],
      ['b', 'Research and data stories', 'Coverage and links'],
      ['r', 'Reviews in specialist media', 'Review count plus AI mentions'],
      ['r', 'Launch news timed to stock', 'Coverage and launch-week sales'],
    ],
  },
  {
    id: 'sponsorship', label: ['SPONSORS', '& EVENTS'], name: 'Sponsorship & events', lean: 'b',
    role: 'Lends you the emotion of a sport or a cause. Activation at the event turns that feeling into trial.',
    tactics: [
      ['b', 'Title sponsorship of an event or team', 'Awareness among fans'],
      ['b', 'Athlete ambassadors', 'Brand association'],
      ['a', 'Sampling at events', 'Trial and follow-up sales'],
      ['a', 'Event-only offers at the stand', 'Sales and sign-ups'],
    ],
  },
];

// Geometry, in a 400 by 400 viewBox centred on (200, 200).
const C = 200;
const R_HUB = 58;
const R_CH_IN = 62, R_CH_OUT = 156;
const R_TA_IN = 160, R_TA_OUT = 196;
const SLOT = 360 / CHANNELS.length;
const OFFSET = -SLOT; // channel 0 (TV) starts one slot left of twelve o'clock, so PR to out of home fill the top half
const GAP = 0.9; // degrees between tactic arcs

const rad = (deg) => ((deg - 90) * Math.PI) / 180;
const pt = (r, deg) => [C + r * Math.cos(rad(deg)), C + r * Math.sin(rad(deg))];
const f = (n) => Math.round(n * 100) / 100;

function sector(r0, r1, a0, a1) {
  const [x0, y0] = pt(r1, a0), [x1, y1] = pt(r1, a1);
  const [x2, y2] = pt(r0, a1), [x3, y3] = pt(r0, a0);
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M${f(x0)} ${f(y0)}A${r1} ${r1} 0 ${large} 1 ${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}A${r0} ${r0} 0 ${large} 0 ${f(x3)} ${f(y3)}Z`;
}

// An arc for a label to sit on. Labels in the bottom half run the other way
// round so they read left to right.
function labelArc(r, a0, a1, flip) {
  if (!flip) {
    const [x0, y0] = pt(r, a0), [x1, y1] = pt(r, a1);
    return `M${f(x0)} ${f(y0)}A${r} ${r} 0 0 1 ${f(x1)} ${f(y1)}`;
  }
  const [x0, y0] = pt(r, a1), [x1, y1] = pt(r, a0);
  return `M${f(x0)} ${f(y0)}A${r} ${r} 0 0 0 ${f(x1)} ${f(y1)}`;
}

const esc = (s) => s.replace(/</g, '&lt;').replace(/>/g, '&gt;');

let defs = '', groups = '';
CHANNELS.forEach((ch, i) => {
  const a0 = OFFSET + i * SLOT, a1 = a0 + SLOT;
  const mid = (a0 + a1) / 2;
  const norm = ((mid % 360) + 360) % 360;
  const flip = norm > 90 && norm < 270;
  // Two-line labels sit on two radii. In the bottom half the inner radius is
  // the upper line on screen, so the lines swap.
  const radii = ch.label.length === 1 ? [116] : flip ? [105, 127] : [127, 105];
  let labels = '';
  ch.label.forEach((line, k) => {
    const id = `tw-arc-${ch.id}-${k}`;
    defs += `<path id="${id}" d="${labelArc(radii[k], a0, a1, flip)}"/>`;
    labels += `<text class="tw-lab" dy="0.35em"><textPath href="#${id}" startOffset="50%">${esc(line)}</textPath></text>`;
  });
  const t = ch.tactics.length, w = SLOT / t;
  let arcs = '';
  ch.tactics.forEach(([job], k) => {
    arcs += `<path class="tw-t tw-${job}" d="${sector(R_TA_IN, R_TA_OUT, a0 + k * w + GAP / 2, a0 + (k + 1) * w - GAP / 2)}"/>`;
  });
  groups += `<g class="tw-seg tw-lean-${ch.lean}" data-ch="${ch.id}" aria-label="${esc(ch.name)}">`
    + `<path class="tw-ch" d="${sector(R_CH_IN, R_CH_OUT, a0 + 0.6, a1 - 0.6)}"/>${labels}${arcs}</g>`;
});

const hub = `<g aria-hidden="true"><circle class="tw-hub" cx="${C}" cy="${C}" r="${R_HUB}"/>`
  + `<line class="tw-axis" x1="${C - R_HUB + 10}" y1="${C}" x2="${C + R_HUB - 10}" y2="${C}"/>`
  + `<text class="tw-hub-big" x="${C}" y="${C - 19}">LONG</text>`
  + `<text class="tw-hub-small" x="${C}" y="${C - 7}">BUILD MEMORY</text>`
  + `<text class="tw-hub-small" x="${C}" y="${C + 15}">PROMPT A SALE</text>`
  + `<text class="tw-hub-big" x="${C}" y="${C + 35}">SHORT</text></g>`;

const svg = `<svg class="tw-svg" viewBox="0 0 400 400" role="group" aria-label="Channel tactics wheel"><defs>${defs}</defs>${groups}${hub}</svg>`;

const legend = `<ul class="dg-list tw-legend">`
  + `<li><span class="tw-key tw-b"></span><span><span class="tw-key-name">Brand building</span> Broad reach that builds memory. Judge it over months.</span></li>`
  + `<li><span class="tw-key tw-r"></span><span><span class="tw-key-name">Both jobs</span> Carries the brand and asks for a response.</span></li>`
  + `<li><span class="tw-key tw-a"></span><span><span class="tw-key-name">Sales activation</span> Targets people ready to buy. Judge it within weeks.</span></li>`
  + `<li><span class="tw-key tw-f"></span><span><span class="tw-key-name">Fulfilment</span> Collects demand that already exists. Check it is extra.</span></li>`
  + `</ul>`;

const panels = CHANNELS.map((ch) => {
  const rows = ch.tactics.map(([job, name, judge]) =>
    `<li class="tw-row"><span class="tw-chip tw-${job}">${JOBS[job]}</span><span class="tw-tactic">${esc(name)}</span><span class="tw-judge">Judge it on ${esc(judge.charAt(0).toLowerCase() + judge.slice(1))}</span></li>`).join('');
  return `<section class="tw-panel" id="tw-p-${ch.id}" data-ch="${ch.id}"><span class="dg-strong">${esc(ch.name)}</span><span class="dg-q">${esc(ch.role)}</span><ul class="dg-list tw-rows">${rows}</ul></section>`;
}).join('');

const figure = `<figure class="dg dg-wheel" id="tactics-wheel"><div class="dg-head"><span class="dg-kicker">Brand building and sales activation</span><span class="dg-title">The channel tactics wheel</span></div>`
  + `<div class="tw-grid"><div class="tw-stage">${svg}<p class="tw-hint">Tap a channel to see its tactics</p></div><div class="tw-side">${legend}<div class="tw-panels" aria-live="polite">${panels}</div></div></div>`
  + `<figcaption class="dg-note">Twelve channels and 48 tactics, sorted by the main job each one does. Channels across the top mostly build memory, the bottom mostly prompts a sale. Manual Focus's classification, drawing on Binet and Field (IPA, 2013) and Thinkbox's Profit Ability 2.</figcaption></figure>`;

const src = readFileSync(POST, 'utf8');
const start = '<!-- wheel:start -->', end = '<!-- wheel:end -->';
const i0 = src.indexOf(start), i1 = src.indexOf(end);
if (i0 < 0 || i1 < 0) throw new Error(`markers not found in ${POST}`);
writeFileSync(POST, src.slice(0, i0 + start.length) + '\n' + figure + '\n' + src.slice(i1));
console.log(`wheel written, ${CHANNELS.length} channels, ${CHANNELS.reduce((n, c) => n + c.tactics.length, 0)} tactics`);
