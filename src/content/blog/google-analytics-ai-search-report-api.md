---
title: "What Google's AI search data in GA4 means for marketing teams"
date: 2026-12-11
tags: ["ai-briefing", "ai", "go-to-market"]
description: "Google put AI Overview and AI Mode clicks into Google Analytics and the Search Console API on 9 and 10 December 2026, so teams can automate AI search reports."
podcast:
  audio: "https://manual-focus-podcast.manual-focus.workers.dev/episodes/google-analytics-ai-search-report-api.mp3"
  duration: 416
  bytes: 4986716
  published: 2026-12-11
faq:
  - question: "Can Google Analytics show traffic from AI Overviews and AI Mode?"
    answer: "Yes, through a linked Search Console property. Since 10 December 2026 Google Analytics has a Generative AI report under Reports, then Search Console, that shows impressions, clicks and click-through rate from AI Overviews and AI Mode for each page, by country and device. It covers organic AI Search only, with data from 18 May 2026."
  - question: "Does the Search Console API include AI Overview data?"
    answer: "Yes. On 9 December 2026 Google added an optional scope parameter to the Search Console Search Analytics API. Set to generativeAi, it returns clicks, impressions and click-through rate from AI Overviews, AI Mode and generative AI features in Discover, back to 18 May 2026. Average position and query-level rows are not included, and existing integrations keep working unchanged."
  - question: "Can I see sessions or conversions from AI Overviews in GA4?"
    answer: "Not in the new report. Google's help page says the Generative AI report in Google Analytics shows its AI Search metrics separately and does not combine them with Analytics metrics such as active users, sessions or key events. Teams that want revenue per AI click have to join the data themselves, for example in a spreadsheet or BigQuery."
  - question: "Can I pull Instagram or YouTube data from the Search Console API?"
    answer: "Yes, for verified platform properties. Since 9 December 2026 the Search Console API and the bulk export to BigQuery support platform properties for YouTube, Instagram, TikTok and X, with Search, Discover, News and generative AI data from the date each was verified. Adding or deleting platform properties through the API is not supported."
sources:
  - title: "Generative AI performance data and platform properties in the Search Console API"
    url: "https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms"
    publisher: "Google Search Central"
  - title: "Generative AI report"
    url: "https://support.google.com/analytics/answer/19061024?hl=en"
    publisher: "Google Analytics Help"
  - title: "What's new in Google Analytics"
    url: "https://support.google.com/analytics/answer/9164320"
    publisher: "Google Analytics Help"
  - title: "Google Analytics Now Has Search Console Generative AI Metrics"
    url: "https://www.seroundtable.com/google-analytics-search-console-generative-ai-metrics-42740.html"
    publisher: "Search Engine Roundtable"
  - title: "Google Adds API For Search Console AI Performance Data & Platform Properties"
    url: "https://www.seroundtable.com/google-sc-ai-api-access-42726.html"
    publisher: "Search Engine Roundtable"
---

Google Analytics gained a Generative AI report on 10 December 2026, a day after Google opened the same AI Overview and AI Mode data to the Search Console API. Both feeds report clicks, impressions and click-through rate from 18 May 2026 onwards, so marketing teams can now put AI search on the dashboards their boards already read.

## Key takeaways

- On 9 December 2026 Google added an optional `scope` parameter to the Search Console Search Analytics API, and setting it to `generativeAi` returns clicks, impressions and CTR from AI Overviews, AI Mode and generative AI features in Discover.
- On 10 December 2026 Google Analytics added a Generative AI report, under Reports and then Search Console, with impressions, clicks and CTR by page, country and device.
- Both sources start on 18 May 2026, and neither gives average position or individual queries.
- Google Analytics keeps the AI metrics apart from sessions, active users and key events, so the new report won't tell you what an AI click earns.
- Verified YouTube, Instagram, TikTok and X properties now work in the Search Console API and the BigQuery bulk export.

## Two releases in two days

Search Advocate Daniel Waisberg announced the API change on [Google Search Central](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms) on 9 December. The new `scope` parameter works with three search types, web text, web multimodal and Discover, and Google says the numbers match the generative AI reports inside Search Console. Supported dimensions and filters follow those reports too, and integrations that don't set the parameter carry on as before. A property with no AI impressions in the period gets an empty response.

The same post brings platform properties into the Search Analytics and Sites APIs and the bulk data export to BigQuery. A brand that has verified its YouTube channel or TikTok account in Search Console can query that account's Search, Discover, News and generative AI performance through the API, from the date it was verified.

A day later Google added an entry titled "Google Search Generative AI metrics in Google Analytics" to its [what's new page](https://support.google.com/analytics/answer/9164320). The [help page for the report](https://support.google.com/analytics/answer/19061024?hl=en) says it appears in the Search Console collection once a Search Console property is linked to a web data stream. Barry Schwartz at [Search Engine Roundtable](https://www.seroundtable.com/google-analytics-search-console-generative-ai-metrics-42740.html) reported that he couldn't yet see it in his own account, so expect a gradual rollout.

When Google first added AI clicks to Search Console on 1 December, our [briefing on that release](/blog/search-console-ai-clicks-ctr-seo-teams/) noted that Google had said nothing about the API, which left teams that report through dashboards waiting. The API release answers that, and the Google Analytics report covers the reporting half of the reconciliation that post recommended.

## GA4 or Search Console, which to use?

Each tool now holds the same core numbers, but they serve different jobs.

| Question you need answered | Best source | Why |
|---|---|---|
| Which pages earn AI clicks, by country and device | Google Analytics Generative AI report | Sits in the tool marketing leaders already open, no export needed |
| Which topics are rising in AI answers | Search Console Insights report | Query groups and AI impression share live only there |
| AI performance for every site and section, every week | Search Console API | Scheduled pulls by page, country, device or date, back to 18 May |
| AI performance of your social accounts | Search Console API and BigQuery export | Platform properties for YouTube, Instagram, TikTok and X |
| What an AI click is worth in revenue | None of them alone | Google Analytics keeps AI metrics apart from sessions and key events |

## Who gains most from this?

Marketing leaders gain the most. Until this week an AI search number reached the board as a screenshot from an SEO lead or a figure from a third-party tracker. A CMO can now open Google Analytics and see AI Overview and AI Mode clicks next to the channel reports they already review, using Google's own definitions. So the whole leadership team can watch AI search as one line on a familiar screen.

Analytics and SEO teams get the automation. With the API, an analyst can build one scheduled job that pulls AI clicks for every property, market and page group, and feed it into Looker Studio or BigQuery alongside paid search data. Brands with several country sites can compare AI click-through rate across markets without twenty manual exports, and the platform property support lets a social lead report how a YouTube channel performs in Google next to the website.

Google keeps the two sets of metrics apart, which limits what the report can prove. Google Analytics shows AI clicks and AI impressions, and it shows sessions and key events, but it won't put them in one table. You can't filter conversions down to visits that came from an AI Overview, so revenue per AI click still needs a model you build yourself. Our view at Manual Focus is that marketing teams should treat the Google Analytics report as the board view and the API as the working data, and should not report a revenue figure for AI search until they have joined page-level AI clicks to landing-page conversions and checked the result against a period before 18 May.

## What should you build first?

1. **Link Search Console to your main web data stream.** Check the link in Google Analytics admin today, since the Generative AI report needs it, and confirm the right Search Console property is attached for each market.
2. **Schedule a weekly API pull.** Ask your analyst for one job that requests `generativeAi` data by page and country for every property you own and writes it to a sheet or BigQuery table, so you keep history outside Google's interfaces.
3. **Build a page-level join.** Match AI clicks by landing page against sessions and key events for the same pages and weeks, using the approach in the [attribution tear-down](/lens/demand/attribution-teardown/), and label the output as an estimate.
4. **Add your social accounts.** Verify YouTube, Instagram, TikTok and X as platform properties in Search Console, then add them to the same scheduled pull so the brand's AI presence appears in one report.
5. **Save a baseline before January.** Store AI clicks by page group for every week since 18 May now, so a ranking change or a seasonal dip in the new year shows against your own history. Our note on [pre-announced core updates](/blog/google-pre-announced-core-update-ranking-hub/) covers how to set that up.

## Gaps Google left open

Neither Google page says whether the data can split AI Overviews from AI Mode, so both feeds appear to report the features together. Average position and individual queries stay out of the API, which means rank-style reporting for AI answers still depends on third-party tools and studies such as [SISTRIX's citation research](/blog/sistrix-ai-citation-study-geo-tactics/). AI impression share and query groups, the most useful new Search Console metrics for content planning, are not in the API announcement. The Google Analytics help page gives no rollout timetable, and Google hasn't said whether the AI metrics will ever be joined to sessions or key events. Benchmarks such as [Siege Media's 143-site study](/blog/siege-media-ai-ctr-benchmarks-seo-teams/) used the Search Console interface, so expect fresh studies built on the API in the new year.

## Further reading

- [What Search Console's AI click data means for SEO teams](/blog/search-console-ai-clicks-ctr-seo-teams/), the 1 December release this week's API builds on
- [What Siege Media's AI click benchmarks mean for SEO teams](/blog/siege-media-ai-ctr-benchmarks-seo-teams/), for industry figures to compare your own against
- [What the CMA's 3 December deadline means for AI Overview clicks](/blog/cma-deadline-ai-overview-click-data/), on the UK rule that asked for this data
- [Attribution tear-down](/lens/demand/attribution-teardown/), for joining AI clicks to revenue
- [Channel-mix simulator](/lens/demand/channel-mix-simulator/), for testing what AI search figures mean for next year's budget

If you want help building an AI search report your board can read in Google Analytics, our [services page](/services/) explains how we work.
