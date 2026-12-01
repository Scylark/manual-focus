// Public research reports, newest first. The nav's Reports menu reads this list.
// The reports themselves are static pages in public/reports/. Unlisted ones
// (such as the Gravel report) stay out of this list.
export interface Report {
  href: string;
  title: string;
  line: string;
}

export const reports: Report[] = [
  {
    href: '/reports/ai-black-friday-2026/',
    title: 'How big was Black Friday 2026?',
    line: 'UK search demand and what six AI engines told shoppers',
  },
  {
    href: '/reports/rider-panel/',
    title: 'The Rider Panel',
    line: 'A product launch tested in a simulated world of 500 AI agents',
  },
  {
    href: '/reports/ai-shortlist-indoor-cycling/',
    title: 'Which indoor cycling brands does AI recommend?',
    line: '5,562 answers from six AI engines',
  },
];
