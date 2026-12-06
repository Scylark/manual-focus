// Public research reports, newest first. The nav's Reports menu, the
// /reports/ page and the sitemap (astro.config.mjs) all read this list, so a
// report added here shows up in all three. The reports themselves are static
// pages in public/reports/. Only list reports that are public and indexable.
export interface MenuItem {
  href: string;
  title: string;
  line: string;
}

export interface Report extends MenuItem {
  /** The report's full title, as it appears on the report itself. */
  name: string;
  /** Publication date, YYYY-MM-DD. */
  date: string;
  /** Date of the last real edit, YYYY-MM-DD, when later than the publication
   *  date. The sitemap lastmod uses it, so search engines see the change. */
  updated?: string;
  /** The headline figure, shown large on /reports/. */
  figure: string;
  /** Reads on from the figure to make one sentence. Copied from the
   *  report's own findings, never written fresh. */
  finding: string;
}

export const reports: Report[] = [
  {
    href: '/reports/strava-year-in-sport-2026/',
    title: 'Strava Year in Sport 2026',
    line: "What Strava's 2026 report means for endurance brands, checked against UK search",
    name: "What Strava's Year in Sport 2026 means for endurance brands",
    date: '2026-12-06',
    figure: '68%',
    finding: "rise in UK Google searches for strength training over the twelve months Strava's report covers. Strava's users logged 50% more strength sessions.",
  },
  {
    href: '/reports/nike-return-to-cycling/',
    title: "Nike's return to cycling",
    line: 'Who runs Nike Cycling and what its 2027 return means for cycling brands',
    name: 'How Nike came back to cycling',
    date: '2026-12-06',
    figure: '14',
    finding: "years after Nike dropped Lance Armstrong, its logo returns to WorldTour race kit in January 2027. Nike doesn't make the kit.",
  },
  {
    href: '/reports/ai-vs-athletes-2026/',
    title: 'Athletes and AI',
    line: 'Whether AI recommends the kit athletes actually use, from 720 answers',
    name: 'Does AI recommend what athletes actually use?',
    date: '2026-12-02',
    updated: '2026-12-06',
    figure: '76%',
    finding: 'of AI answers to everyday running shoe questions named the ASICS Novablast. Strava says it was the most logged running shoe of 2026.',
  },
  {
    href: '/reports/rider-panel-helmet-launch/',
    title: 'Rider Panel helmet launch',
    line: 'How the trade and 1,000 simulated cyclists respond to a new helmet',
    name: 'Rider Panel helmet launch study',
    date: '2026-12-02',
    updated: '2026-12-06',
    figure: 'Half',
    finding: 'the reach for a new helmet brand once its safety rating came back weak. Nobody bought it.',
  },
  {
    href: '/reports/google-rank-vs-ai/',
    title: 'Google rank and AI',
    line: 'How often AI cites what ranks on Google, across 14,113 answers',
    name: 'Does ranking on Google get you named by AI?',
    date: '2026-12-01',
    updated: '2026-12-06',
    figure: '32%',
    finding: "of the sites AI engines cite were on Google's first page for the same question.",
  },
  {
    href: '/reports/ai-shortlist-cycling-helmets/',
    title: 'Cycling helmets',
    line: 'Which helmet brands six AI engines recommend, from 5,184 answers',
    name: 'Which cycling helmet brands does AI recommend?',
    date: '2026-12-01',
    updated: '2026-12-06',
    figure: '61%',
    finding: 'of AI answers to unbranded UK road helmet questions name Giro. All six engines put it first.',
  },
  {
    href: '/reports/ai-black-friday-2026/',
    title: 'Black Friday 2026',
    line: 'UK search demand and what six AI engines told shoppers',
    name: 'Black Friday 2026 demand and what AI told UK shoppers',
    date: '2026-11-30',
    updated: '2026-12-06',
    figure: '19%',
    finding: "fall in UK searches for sports brands' Black Friday deals, year on year. Searches for “black friday” on its own held level.",
  },
  {
    href: '/reports/rider-panel/',
    title: 'Rider Panel launch study',
    line: 'A product launch tested in a simulated world of 500 AI agents',
    name: 'Rider Panel launch study',
    date: '2026-11-10',
    updated: '2026-12-06',
    figure: '3',
    finding: 'agents in 500 bought a new smart trainer that launched without independent reviews. With strong reviews 26 did.',
  },
  {
    href: '/reports/ai-shortlist-indoor-cycling/',
    title: 'Indoor cycling brands',
    line: 'Which brands six AI engines recommend, from 5,562 answers',
    name: 'Which indoor cycling brands does AI recommend?',
    date: '2026-10-19',
    updated: '2026-12-06',
    figure: '83%',
    finding: 'of AI answers to unbranded UK smart trainer questions name Wahoo. Tacx comes next on 65%.',
  },
  {
    href: '/reports/the-gravel-opportunity/',
    title: 'UK gravel',
    line: 'What UK riders search for in gravel kit and events',
    name: 'An overview of UK gravel',
    date: '2026-10-14',
    updated: '2026-12-06',
    figure: '42%',
    finding: 'rise in UK searches for gravel wheels since 2022/23 on Google Trends, against 9% for road bike wheels.',
  },
];

/** The /reports/ page, which the Reports menu links to last. */
export const allReports: MenuItem = {
  href: '/reports/',
  title: 'All reports',
  line: 'Every study on one page, with its headline finding',
};

/** Newest report date or edit, used as the /reports/ page's sitemap lastmod. */
export const reportsUpdated = reports.map((r) => r.updated ?? r.date).sort().at(-1)!;
