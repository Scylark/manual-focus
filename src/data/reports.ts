// Public research reports, newest first. The nav's Reports menu reads this list.
// The reports themselves are static pages in public/reports/.
export interface MenuItem {
  href: string;
  title: string;
  line: string;
}

export const reports: MenuItem[] = [
  {
    href: '/reports/nike-return-to-cycling/',
    title: "Nike's return to cycling",
    line: 'Who runs Nike Cycling and what its 2027 return means for cycling brands',
  },
  {
    href: '/reports/ai-vs-athletes-2026/',
    title: 'Athletes and AI',
    line: 'Whether AI recommends the kit athletes actually use, from 720 answers',
  },
  {
    href: '/reports/rider-panel-helmet-launch/',
    title: 'Rider Panel helmet launch',
    line: 'How the trade and 1,000 simulated cyclists respond to a new helmet',
  },
  {
    href: '/reports/google-rank-vs-ai/',
    title: 'Google rank and AI',
    line: 'How often AI cites what ranks on Google, across 14,113 answers',
  },
  {
    href: '/reports/ai-black-friday-2026/',
    title: 'Black Friday 2026',
    line: 'UK search demand and what six AI engines told shoppers',
  },
  {
    href: '/reports/rider-panel/',
    title: 'Rider Panel launch study',
    line: 'A product launch tested in a simulated world of 500 AI agents',
  },
  {
    href: '/reports/ai-shortlist-cycling-helmets/',
    title: 'Cycling helmets',
    line: 'Which helmet brands six AI engines recommend, from 5,184 answers',
  },
  {
    href: '/reports/ai-shortlist-indoor-cycling/',
    title: 'Indoor cycling brands',
    line: 'Which brands six AI engines recommend, from 5,562 answers',
  },
  {
    href: '/reports/the-gravel-opportunity/',
    title: 'UK gravel',
    line: 'What UK riders search for in gravel kit and events',
  },
];
