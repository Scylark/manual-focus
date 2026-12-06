// Adds the site's standard header and footer to the static research reports.
//
// The reports in public/reports/ are self-contained HTML files built outside
// Astro, so they ship without the site nav and readers can't get anywhere else
// from them. After each build this copies the real, rendered header, footer and
// search palette from a reference page into every dist/reports/*/index.html,
// so the chrome always matches the rest of the site.
//
// Only the chrome's own CSS is copied (rules scoped to the header and footer
// components, the palette, the utility classes they use, and the colour and
// font tokens). The site's element rules (body, h1-h6, a, main) are left out
// so they can't restyle the report content. Theme stays with the report's own
// switch, so the nav's duplicate theme toggle is hidden on report pages.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const REFERENCE = 'about/index.html';
const MARK = 'mf-report-chrome';

// Split minified CSS into top-level blocks, keeping @media/@supports bodies parsed.
function parseCss(css) {
  const out = [];
  let i = 0;
  while (i < css.length) {
    const open = css.indexOf('{', i);
    if (open < 0) break;
    const prelude = css.slice(i, open).trim();
    let depth = 1;
    let j = open + 1;
    while (j < css.length && depth) {
      if (css[j] === '{') depth++;
      else if (css[j] === '}') depth--;
      j++;
    }
    const body = css.slice(open + 1, j - 1);
    if (/^@(media|supports)/.test(prelude)) out.push({ prelude, children: parseCss(body) });
    else out.push({ prelude, body });
    i = j;
  }
  return out;
}

// Split a selector list at its top-level commas, leaving commas inside :is(), :not() and the like alone.
function splitSelectors(prelude) {
  const out = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < prelude.length; i++) {
    const ch = prelude[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth--;
    else if (ch === ',' && depth === 0) {
      out.push(prelude.slice(start, i));
      start = i + 1;
    }
  }
  out.push(prelude.slice(start));
  return out;
}

// The site is dark unless switched (Base.astro forces dark on load). Reports either set data-theme themselves
// or leave it unset while showing a dark page, so the chrome treats "not light" as dark.
const darkDefault = (sels) =>
  sels
    .flatMap((sel) => (/\[data-theme=["']?dark["']?\]/.test(sel) ? [sel, sel.replace(/\[data-theme=["']?dark["']?\]/, ':root:not([data-theme=light])')] : [sel]))
    .join(',');

// Every chrome element sits inside one of these. Each copied rule gets one extra class of specificity from
// them, so the copied rules keep their order among themselves but always beat BASE_CSS below and the reports'
// own element rules. On the site, a utility class such as .btn-cta beats the global `a` rule, and this keeps
// that true when the global rules are scoped to the chrome.
const ROOTS = ['.nav-header', '.footer', '.palette-overlay'];
const BUMP = `:is(${ROOTS.flatMap((r) => [r, `${r} *`]).join(',')})`;
const bump = (sel) => {
  const at = sel.search(/::|:(?:before|after|first-line|first-letter)\b/);
  return at < 0 ? `${sel.trimEnd()}${BUMP}` : `${sel.slice(0, at)}${BUMP}${sel.slice(at)}`;
};

function chromeCss(css, cids, classes) {
  const cidRe = new RegExp(`data-astro-cid-(${cids.join('|')})`);
  const keepSelector = (sel) => {
    sel = sel.trim();
    if (cidRe.test(sel)) return true;
    // Utility or palette rules: only class/attribute/pseudo selectors, and every class must appear in the chrome.
    if (/(^|[\s>+~(])(html|body|main|h[1-6]|a|p|ul|li|img|button|input|section|header|footer|nav|\*)(?![\w-])/.test(sel)) return false;
    const used = sel.match(/\.[\w-]+/g) || [];
    return used.length > 0 && used.every((c) => classes.has(c.slice(1)));
  };
  const walk = (blocks) =>
    blocks
      .map((b) => {
        if (b.children) {
          const inner = walk(b.children);
          return inner ? `${b.prelude}{${inner}}` : '';
        }
        if (b.prelude.startsWith('@keyframes') || b.prelude.startsWith('@font-face')) return `${b.prelude}{${b.body}}`;
        if (b.prelude === ':root' || /^\[data-theme=["']?dark["']?\]$/.test(b.prelude)) {
          const vars = b.body.split(';').filter((d) => d.trim().startsWith('--'));
          return vars.length ? `${darkDefault([b.prelude])}{${vars.join(';')}}` : '';
        }
        const sels = splitSelectors(b.prelude);
        return sels.every(keepSelector) ? `${darkDefault(sels.map(bump))}{${b.body}}` : '';
      })
      .join('');
  return walk(parseCss(css));
}

// First, wipe whatever the report's own stylesheet does to the chrome (its footer card, its link colour, its
// button and paragraph rules) back to browser defaults. SVG and images are left alone, because `revert` would
// also undo their width, height, fill and stroke attributes. Then the site's global rules from Base.astro go
// back on, scoped to the chrome. All of this sits below the copied component rules (see BUMP). Reports load
// Anton and JetBrains Mono, which the site deliberately doesn't (its approved look is the fallback stack), so
// the chrome's font tokens skip them. The site sets no color-scheme, so the chrome doesn't inherit the reports'.
const C = ':is(.nav-header,.footer,.palette-overlay)';
const IN = `${C} :where(:not(svg,svg *,img))`;
const ALL = [C, IN, `${C}::before`, `${C}::after`, `${IN}::before`, `${IN}::after`].join(',');
const BASE_CSS = [
  `${ALL}{all:revert}`,
  `${ALL}{box-sizing:border-box;margin:0;padding:0}`,
  `${C}{--font-display:'Bebas Neue','Arial Narrow',sans-serif;--font-mono:'SF Mono',Menlo,monospace;color-scheme:normal;font-family:var(--font-family);font-size:var(--font-size-body);font-weight:var(--font-weight-regular);line-height:var(--line-height-body);color:var(--color-text);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}`,
  `${C} :is(h1,h2,h3,h4,h5,h6){font-family:var(--font-display);font-weight:var(--font-weight-regular);line-height:var(--line-height-heading);letter-spacing:-.01em;text-transform:uppercase}`,
  `${C} h1{font-size:clamp(2.5rem,6.5vw,6rem)}`,
  `${C} h2{font-size:var(--font-size-2xl)}`,
  `${C} h3{font-size:var(--font-size-xl)}`,
  `${C} :is(h1,h2)+:is(p,.lead){margin-top:var(--space-md)}`,
  `${C} p+p{margin-top:var(--space-sm)}`,
  `${C} a{color:var(--color-text);text-decoration-thickness:1px;text-underline-offset:.2em}`,
  `${C} :focus-visible{outline:2px solid var(--color-text);outline-offset:3px}`,
  `${C} ::selection{background:var(--color-cta-start);color:#fff}`,
  `@media(max-width:768px){${C} h1{font-size:clamp(2rem,9vw,3.5rem);line-height:1.02}${C} h2{font-size:clamp(1.75rem,7vw,2.5rem);line-height:1.05}${C} h3{font-size:clamp(1.25rem,5vw,1.75rem)}}`,
].join('');

// Rules for the report pages themselves: room for the fixed header, report rails moved below it, footer clear of the rail.
const LAYOUT_CSS = [
  'html body{padding-top:4.5rem}',
  'html{scroll-padding-top:5rem}',
  '.nav-header [data-theme-toggle]{display:none!important}',
  '.rail{top:4.5rem!important}',
  '.burger{top:calc(4.5rem + 12px + env(safe-area-inset-top,0px))!important}',
  'footer.footer{position:relative;z-index:2}',
  '@media (min-width:1025px){.rail~footer.footer{margin-left:var(--nav,250px)!important}}',
].join('');

export default function reportChrome() {
  return {
    name: 'report-chrome',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const ref = readFileSync(join(root, REFERENCE), 'utf8');
        const head = ref.slice(0, ref.indexOf('</head>'));
        const bodyStart = ref.indexOf('<body');
        const body = ref.slice(bodyStart);
        const open = body.indexOf('>') + 1;
        const main = body.indexOf('<main');
        const mainEnd = body.indexOf('</main>') + '</main>'.length;

        // Header plus its script, without the scroll bar and the skip link (the reports have no #main-content).
        const before = body
          .slice(open, main)
          .replace(/<div class="scroll-progress"[^>]*><\/div>/, '')
          .replace(/<a href="#main-content"[^>]*>[^<]*<\/a>/, '')
          .replace(/ is-active/g, '')
          .replace(/ aria-current="page"/g, '');
        // Footer, its newsletter script, the search palette and its script. Later page scripts are left out.
        const rest = body.slice(mainEnd);
        const paletteScript = rest.indexOf('search-index.json');
        const after = rest.slice(0, rest.indexOf('</script>', paletteScript) + '</script>'.length);

        const markup = before + after;
        const cids = [...new Set(markup.match(/data-astro-cid-([a-z0-9]+)/g) || [])].map((s) => s.slice('data-astro-cid-'.length));
        const classes = new Set((markup.match(/class="([^"]+)"/g) || []).flatMap((s) => s.slice(7, -1).split(/\s+/)));
        const css = (head.match(/href="(\/_astro\/[^"]+\.css)"/g) || [])
          .map((h) => readFileSync(join(root, h.slice(6, -1)), 'utf8'))
          .map((c) => chromeCss(c, cids, classes))
          .join('');
        const style = `<style id="${MARK}">${BASE_CSS}${css}${LAYOUT_CSS}</style>`;

        const reportsDir = join(root, 'reports');
        if (!existsSync(reportsDir)) return;
        for (const name of readdirSync(reportsDir)) {
          const file = join(reportsDir, name, 'index.html');
          if (!existsSync(file)) continue;
          let html = readFileSync(file, 'utf8');
          if (html.includes(`id="${MARK}"`)) continue;
          if (html.includes('</head>')) html = html.replace('</head>', () => `${style}</head>`);
          // Keep <meta charset> first, so the browser finds it in the first 1024 bytes.
          else html = html.replace(/<head[^>]*>(\s*<meta charset="[^"]*">)?/, (m) => `${m}${style}`);
          if (/<body[^>]*>/.test(html)) html = html.replace(/<body[^>]*>/, (m) => `${m}${before}`);
          else if (html.includes('</head>')) html = html.replace('</head>', () => `</head>${before}`);
          else {
            // No </head> or <body> tags: put the header in front of the first element that belongs in the body.
            const at = html.search(/<(nav|div|main|header|section|aside|article|a|button|h1)\b/);
            html = at >= 0 ? html.slice(0, at) + before + html.slice(at) : html;
          }
          const end = html.lastIndexOf('</body>') >= 0 ? html.lastIndexOf('</body>') : html.lastIndexOf('</html>');
          html = end >= 0 ? html.slice(0, end) + after + html.slice(end) : html + after;
          writeFileSync(file, html);
          logger.info(`site header and footer added to /reports/${name}/`);
        }
      },
    },
  };
}
