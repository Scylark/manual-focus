---
post: google-analytics-ai-search-report-api
title: "What Google's AI search data in GA4 means for marketing teams"
chapters:
  - title: "Cold open"
    at: "If your boss opens Google Analytics on Monday"
  - title: "The Search Console API"
    at: "When we covered that, we said Google hadn't mentioned the API"
  - title: "The new GA4 report"
    at: "Then on the tenth, Google Analytics added a Generative AI report"
  - title: "What changes for leadership and analysts"
    at: "Here's what I'd want to know as a marketing director"
  - title: "What an AI click is worth"
    at: "Now, the catch"
  - title: "Get AI on this"
    at: "Right, so what do you hand over"
  - title: "What we don't know"
    at: "What don't we know yet"
  - title: "The takeaway"
    at: "So the takeaway"
---

James and Hannah talk through two Google releases from 9 and 10 December
2026. The Search Console API now returns clicks, impressions and click-through
rate from AI Overviews, AI Mode and Discover's AI features, back to 18 May
2026, and Google Analytics has a new Generative AI report with the same
metrics by page, country and device. They cover what changes for leadership
and for analysts, why the report can't yet tell you what an AI click is worth,
and three jobs to hand to AI.

## Get AI on this

Paste these into whichever AI assistant you use. Swap the bracketed parts for
your own details. The first one needs an assistant that can run on a
schedule; the second needs file uploads.

### 1. A weekly AI search report

```text
Set this up as a routine that runs every Monday morning.

I run marketing for [brand] at [website], selling mainly in [markets]. Each
week I'll attach the generative AI performance data from Google Search Console
(clicks, impressions and click-through rate from AI Overviews and AI Mode) by
page and country for the last two complete weeks, exported or pulled through
the Search Console API.

Compare the latest week with the week before. Give me:
1. A table with the columns: Page | Country | AI clicks this week | AI clicks
   last week | Change | AI impressions this week | AI CTR this week.
2. The ten pages with the largest gain and the ten with the largest fall in AI
   clicks.
3. Up to three lines on anything that looks unusual, such as a page whose AI
   impressions rose while its AI clicks fell.

Use only the numbers in the files. If a page or country is missing from one
week, say so rather than treating it as zero.
```

### 2. Join AI clicks to conversions

```text
I run marketing for [brand] at [website]. I want an estimate of how AI search
clicks relate to sessions and conversions, page by page.

Attached are:
- Google Search Console generative AI data by page for [date range]
  (AI clicks, AI impressions, AI CTR)
- a Google Analytics landing page report for the same dates with sessions and
  key events from organic Google search

Match the two files by page URL, normalising trailing slashes, query strings
and http versus https. Give me a table with the columns: Page | AI clicks |
AI impressions | Organic sessions | Key events | AI clicks as a share of
organic sessions.

Label the whole output as an estimate, since Google Analytics doesn't tie key
events to AI clicks. List every page that appears in one file but not the
other, and tell me which matches you weren't sure of. Don't calculate revenue
or conversion rates for AI clicks.
```

### 3. Check what's linked and verified

```text
I run marketing for [brand]. Here is a list of everything we own online:
[list each website, country site, YouTube channel, Instagram, TikTok and X
account].

Here is what I can see in our accounts: [paste the list of properties in
Google Search Console, the Search Console links in Google Analytics admin,
and the web data streams in Google Analytics].

Give me a table with the columns: Asset | Verified in Search Console? (yes,
no, or not shown) | Linked to a Google Analytics web data stream? (yes, no,
or not applicable) | What to do next.

Google Analytics' Generative AI report needs a Search Console property linked
to a web data stream, and social accounts need to be verified as platform
properties in Search Console. Flag any asset you can't find in what I pasted
rather than assuming it's set up.
```
