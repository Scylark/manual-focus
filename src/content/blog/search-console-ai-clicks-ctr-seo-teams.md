---
title: "What Search Console's AI click data means for SEO teams"
date: 2026-12-02
tags: ["ai-briefing", "ai", "go-to-market"]
description: "Google added clicks and CTR from AI Overviews and AI Mode to Search Console on 1 December 2026, worldwide, so SEO teams can report AI search on Google's data."
podcast:
  audio: "https://manual-focus-podcast.manual-focus.workers.dev/episodes/search-console-ai-clicks-ctr-seo-teams.mp3"
  duration: 402
  bytes: 4820890
  published: 2026-12-02
faq:
  - question: "Does Google Search Console show clicks from AI Overviews?"
    answer: "Yes. Since 1 December 2026 the generative AI performance report in Google Search Console shows clicks and average click-through rate from AI Overviews and AI Mode, alongside the impressions it has reported since June. Google says the click data is available globally, so sites outside the UK get it too."
  - question: "What is AI impression share in Search Console?"
    answer: "AI impression share is a new Search Console metric showing the share of Google's generative AI responses for a group of related queries that included at least one link to your site. Google reports it in five bands, from 0 to 20% up to 80 to 100%, and only for query groups with more than 100 impressions. It is rolling out gradually."
  - question: "Can I see which queries trigger AI Overviews for my site?"
    answer: "No. Google Search Console doesn't show individual queries for generative AI features, which Google puts down to its privacy standards. It shows query groups instead, clusters of similar searches sorted into top, trending up and trending down, in a new generative AI card in the Insights report. Query groups are rolling out over the coming weeks."
  - question: "Did the CMA make Google add AI click data to Search Console?"
    answer: "Google hasn't said so. The UK Competition and Markets Authority gave Google until 3 December 2026 to provide transparency metrics for search AI features, including impressions, clicks and click-through rate. Google shipped clicks and click-through rate on 1 December, worldwide, and its announcement doesn't mention the CMA."
sources:
  - title: "Deeper insights into your Search generative AI and property group performance in Search Console"
    url: "https://developers.google.com/search/blog/2026/12/search-generative-ai-insights"
    publisher: "Google Search Central"
  - title: "Build your audience and measure performance with new Search updates"
    url: "https://blog.google/products-and-platforms/products/search/discovery-updates-insights/"
    publisher: "Google"
  - title: "How to be heard within the AI search conversation"
    url: "https://developers.google.com/search/blog/2026/12/the-ai-search-conversation"
    publisher: "Google Search Central"
  - title: "The publisher conduct requirement, summary"
    url: "https://assets.publishing.service.gov.uk/media/6a7195d7aec8358a34958bfa/Publisher_conduct_requirement_-_3_Aug_2026.pdf"
    publisher: "Competition and Markets Authority"
  - title: "Google Search Console Generative AI Click, Query and Impression Share Data"
    url: "https://www.seroundtable.com/google-search-console-generative-ai-data-42650.html"
    publisher: "Search Engine Roundtable"
---

Google Search Console started showing clicks and click-through rate from AI Overviews and AI Mode on 1 December 2026, worldwide, two days before a UK competition deadline. Google says half of sites with daily AI impressions get a higher click-through rate from those features than from Search overall, a claim SEO teams can now test themselves.

## Key takeaways

- On 1 December 2026 Google added clicks and average click-through rate to the Search Console generative AI performance report, which covers AI Overviews and AI Mode in Search, plus Discover.
- Google says 50% of sites with daily Search AI impressions see a higher click-through rate from AI features than from Search overall, and that nearly a third of AI feature clicks go to a site the user hasn't visited from Search in the past year.
- AI impression share, the share of AI responses for a query group that link to your site, shows in five bands for query groups with more than 100 impressions, and is rolling out gradually.
- Individual queries stay hidden. Search Console groups them into top, trending up and trending down query groups instead.
- The CMA gave Google until 3 December 2026 to supply AI impressions, clicks and click-through rate, and Google's announcement doesn't mention the CMA.

## What Google shipped on 1 December

Three Google posts went out on the same day. On [Search Central](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights), Search Console product lead Moshe Samet and engineering lead Hillel Maoz set out four changes. The generative AI performance reports, which launched in June with impressions as the only metric, now carry total clicks and average CTR, and both can be sliced by dimension. The Insights report gets a generative AI card that groups semantically similar queries and shows impressions and impression share for each group. Verified Instagram, TikTok, X and YouTube properties get the same AI reporting. Search Console also groups web and platform properties that belong to the same brand into one overview.

On [Google's main blog](https://blog.google/products-and-platforms/products/search/discovery-updates-insights/), Mrinalini Loew, general manager of the Search ecosystem, gave the numbers behind the launch and said AI features send "billions of clicks" to the web each week. The same post merges Preferred Sources and Discover Follows into one feature called Favorites, and opens claimable Search profiles to eligible creators and publishers worldwide after pilots in the US, Canada, India and Brazil. In a [third post](https://developers.google.com/search/blog/2026/12/the-ai-search-conversation), Danny Sullivan repeated that "the SEO guidance we've given over the years remains valid" and pointed site owners to the new reports to find gaps.

| Metric | What it measures | Where it appears | Available |
|---|---|---|---|
| AI clicks | Clicks from AI Overviews and AI Mode | Generative AI performance report | Now, globally |
| AI click-through rate | Clicks as a share of AI feature impressions | Generative AI performance report | Now, globally |
| Query groups | Clusters of similar searches, top, rising and falling | Insights report, generative AI card | Gradual, starting with a global subset of properties |
| AI impression share | Share of AI responses for a query group that link to you, in 20-point bands | Insights report, groups over 100 impressions | Gradual, no date |
| Property groups | Combined web, social and video totals for one brand | Top of the property selector | Gradual, needs a verified platform property |

## Did the CMA force this?

Google hasn't said so. The CMA's [summary of the publisher conduct requirement](https://assets.publishing.service.gov.uk/media/6a7195d7aec8358a34958bfa/Publisher_conduct_requirement_-_3_Aug_2026.pdf) says Google "has until 3 December 2026 to comply" and lists "transparency metrics for search AI features, including impressions, clicks, and click-through rate". On 30 November we set out [what that deadline would mean for AI Overview clicks](/blog/cma-deadline-ai-overview-click-data/) and expected the data without knowing the date. Google shipped it two days early. Barry Schwartz at [Search Engine Roundtable](https://www.seroundtable.com/google-search-console-generative-ai-data-42650.html) noted that Google's announcement leaves the CMA out and that the rule only covers the UK, yet Google released the data globally.

## How should SEO teams read the new numbers?

The first job is to check Google's headline claim against your own site. Google published no method behind its 50% figure, so for any one brand the answer could go either way. Compare AI click-through rate with the click-through rate in the standard Performance report for the same pages and the same months. A reference guide that wins many AI impressions and few clicks behaves very differently from a product page that wins both, and the opt-out controls the CMA rule requires make that difference a business decision.

Impression share gives content leads a visibility figure Google never offered before. Third-party tools run sets of prompts and record which brands and sites the engines name, the approach behind studies such as the ones in [what three new AI traffic studies mean for your GEO budget](/blog/ai-referral-traffic-studies-geo-budget/) and our own [Light Meter](/blog/manual-focus-light-meter-ai-visibility/). Google now gives a first-party share for whole topics, which a content lead can set targets against, though the bands are 20 points wide and won't show small gains. Our view at Manual Focus is that UK SEO teams should make Search Console's own AI clicks and impression share the headline AI figures in their monthly report from December, and keep third-party trackers for what Google won't show, which is the individual prompt, the competitor named and engines other than Google.

The property groups matter to brand teams as much as to SEO. A brand whose YouTube channel and TikTok account get cited in AI answers can now see those clicks next to its website's, which supports Sullivan's advice to take part on platforms and forums. Teams that run social and search separately will need to agree who owns that combined number.

## What to do this week

1. **Pull a baseline today.** Export AI clicks, impressions and CTR by page, country and device for every month the report now covers, and save it outside Search Console. The [site audit and refresh playbook](/lens/ops/site-audit-and-refresh/) shows how to group pages by type.
2. **Find the pages with the widest gap.** List the 20 pages with the most AI impressions and sort them by the difference between AI CTR and standard Search CTR. Those are the first candidates for a content rewrite or, in rare cases, an AI grounding opt-out.
3. **Verify your platform properties.** Add your YouTube, TikTok, Instagram and X accounts to Search Console, because property groups and their combined AI totals need at least one verified platform property.
4. **Map query groups to your content plan.** When the generative AI card reaches your property, compare its trending up groups with your topic clusters, using the method in our [SEO cluster generator playbook](/lens/content/seo-cluster-generator/), and brief content against groups where impression share sits in the bottom band.
5. **Reconcile with analytics.** Agree how Search Console's AI clicks will sit beside GA4 sessions, following our [attribution tear-down](/lens/demand/attribution-teardown/), so the board sees one AI search number.

## What Google left unsaid

Google hasn't said how far back the click data goes, whether the report splits AI Overviews from AI Mode or only combines them, or whether these clicks also appear in the standard Performance report, which would matter for anyone adding the two together. Neither post mentions the Search Console API, so teams that report through dashboards may wait. Impression share and query groups have no firm dates and start with a subset of properties. The 50% and one-third figures come from Google, with no sample or method given. The CMA will judge Google's compliance through its own process, and Google's choice to ship worldwide tells you nothing yet about whether the regulator thinks the data goes far enough.

## Further reading

- [What the CMA's 3 December deadline means for AI Overview clicks](/blog/cma-deadline-ai-overview-click-data/), the rule behind this release and the controls it adds
- [Does ranking on Google get you named by AI?](/blog/does-ranking-on-google-get-you-named-by-ai/), on how Google rankings and AI mentions line up
- [What Google's Lens data in Search Console means for SEO teams](/blog/search-console-multimodal-lens-reporting/), the previous change to the generative AI report
- [Google now pre-announces core updates, what it means for SEO](/blog/google-pre-announced-core-update-ranking-hub/), for the December core update landing alongside this data
- [Attribution tear-down](/lens/demand/attribution-teardown/), for joining Search Console and GA4

If you want help turning the new AI data into a reporting line your board trusts, our [services page](/services/) explains how we work.
