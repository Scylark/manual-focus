// /llms.txt: a plain-text map of the site for AI assistants and answer
// engines (https://llmstxt.org). Generated at build time from the content
// collections so it never drifts from the pages it describes.
import { isListed } from '../utils/blog';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SHOW, transcript } from '../utils/podcast';
import { reports } from '../data/reports';

const STACKS: Record<string, string> = {
  brand: 'Brand & positioning',
  demand: 'Demand & growth',
  content: 'Content & channels',
  ops: 'Operating systems',
  productivity: 'Productivity & back office',
};

export async function GET(context: APIContext) {
  const site = context.site!.toString().replace(/\/$/, '');
  const playbooks = await getCollection('lens', (e) => e.data.status !== 'retired');
  const skills = await getCollection('lensSkills');
  const posts = (await getCollection('blog', isListed)).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
  const slugOf = (id: string) => id.split('/').pop()!.replace(/\.md$/, '');

  const lines: string[] = [
    '# Manual Focus',
    '',
    '> Manual Focus is a Sheffield marketing agency for endurance and sports brands, run by senior operators. James Vickers leads it. He was on the founding team at RGT Cycling, which Wahoo Fitness bought. He is a member of the CIM and the CIPR, accredited by the Institute of AI at Professional level (PIoAI). The team works as a fractional CMO or a strategic advisor. It also takes on fixed-price builds, with AI doing the heavy lifting. Manual Focus publishes The Lens, a free library of AI marketing playbooks with installable Claude skills. It also runs Light Meter, which shows which brands AI engines recommend. Its Rider Panel tests a product launch in a simulated world of 500 AI agents, each with their own kit and budget, in the UK or any other market.',
    '',
    '## Working with Manual Focus',
    '',
    `- [Services](${site}/services/): the four ways to work with us, including Fractional CMO`,
    `- [For teams](${site}/teams/): partner funding and season planning for endurance sports teams`,
    `- [Light Meter](${site}/light-meter/): AI visibility studies that show which brands AI recommends`,
    `- [Light Meter Rider Panel](${site}/rider-panel/): market research that tests a product launch in a simulated world of AI agents before it happens`,
    `- [Rider Panel first study](${site}/reports/rider-panel/): 500 simulated UK cyclists who will shop for an indoor trainer this winter react to a new smart trainer launch`,
    `- [Rider Panel helmet launch study](${site}/reports/rider-panel-helmet-launch/): a new helmet brand's launch tested on 1,000 simulated UK cyclists and 14 market agents who decide how the trade responds`,
    `- [About](${site}/about/): James Vickers and the Foundry collective`,
    `- [FAQ](${site}/faq/): how engagements work`,
    `- [Book a free working session](${site}/contact/)`,
    `- [Website and brand brief](${site}/brief/): six questions for anyone planning a new website or a rebrand`,
    '',
    '## Research reports',
    '',
    `- [All research reports](${site}/reports/): every study on one page, newest first`,
    ...reports.map((r) => `- [${r.name}](${site}${r.href}): ${r.figure} ${r.finding}`),
    '',
    '## The Lens (free AI marketing playbooks)',
    '',
    `- [The Lens](${site}/lens/): overview`,
    `- [Start here](${site}/lens/start-here/): where to begin`,
    `- [Capability reference](${site}/lens/capabilities/): what AI can reliably do for marketing this quarter`,
    `- [Library](${site}/lens/library/): all ${playbooks.length} playbooks`,
    '',
  ];
  for (const [stack, name] of Object.entries(STACKS)) {
    const inStack = playbooks.filter((p) => p.data.stack === stack).sort((a, b) => a.data.title.localeCompare(b.data.title));
    if (!inStack.length) continue;
    lines.push(`### ${name}`, '');
    for (const p of inStack) lines.push(`- [${p.data.title}](${site}/lens/${stack}/${slugOf(p.id)}/): ${p.data.description}`);
    lines.push('');
  }
  lines.push(
    '## Claude skills',
    '',
    `${skills.length} skills, installable in Cowork (Customize > Plugins > Add marketplace: Scylark/manual-focus) or Claude Code (/plugin marketplace add Scylark/manual-focus, then /plugin install the-lens@manual-focus).`,
    '',
    ...skills.sort((a, b) => a.data.name.localeCompare(b.data.name)).map((s) => `- [${s.data.name}](${site}/lens/skills/${s.data.name}/)`),
    '',
    '## Podcast',
    '',
    `${SHOW.description}`,
    '',
    `- [Podcast home](${site}${SHOW.hub}): every episode, and where to subscribe`,
    `- [Podcast feed](${site}${SHOW.feed})`,
    ...posts
      .filter((p) => p.data.podcast)
      .map((p) => `- [${p.data.title}](${site}/blog/${p.id}/#podcast)${transcript(p.id) ? `: [transcript](${site}/blog/${p.id}/#transcript)` : ''}`),
    '',
    '## Blog',
    '',
    `- [RSS feed](${site}/rss.xml)`,
    ...posts.map((p) => `- [${p.data.title}](${site}/blog/${p.id}/): ${p.data.description}`),
    '',
  );
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
