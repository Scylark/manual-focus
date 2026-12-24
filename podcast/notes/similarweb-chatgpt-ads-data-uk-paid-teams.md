---
post: similarweb-chatgpt-ads-data-uk-paid-teams
title: "What Similarweb's ChatGPT ads data means for UK paid teams"
chapters:
  - title: "Cold open"
    at: "If your twenty twenty-seven plan has a line for ChatGPT ads"
  - title: "What Similarweb measured"
    at: "Start with where they come from"
  - title: "The UK catches up"
    at: "What about the UK on its own"
  - title: "Falling click rates"
    at: "Now the click rate, which is the bit I'd worry about"
  - title: "Churn and 2027 budgets"
    at: "Fewer clicks, and each click worth less"
  - title: "Get AI on this"
    at: "So, Get AI on this"
  - title: "What we don't know"
    at: "What don't we know"
  - title: "The takeaway"
    at: "So the takeaway. Replace summer benchmarks"
---

James and Hannah go through Similarweb's ChatGPT ad stats report, published on
20 December 2026. Half of eligible UK ChatGPT users saw at least one ad in
November, more than in the US, while click-through rates fell from a July peak
of 1.32% in the US to 0.51% by late November and about half of each month's
advertisers stopped the next month. They cover what that means for 2027
budgets, why UK teams can't treat ChatGPT as a US-only test any more, and
three jobs to hand to AI before the plan is signed off.

## Get AI on this

Paste these into whichever AI assistant you use. Swap the bracketed parts for
your own details. The first two need file uploads. The third needs an
assistant that can produce a spreadsheet, and a person to run the prompts on a
free ChatGPT account, since ads show only on the Free and Go tiers.

### 1. Rebuild the ChatGPT ads forecast on autumn click rates

```text
I run paid media for [brand], selling [one line on what you sell] mainly in
[market]. Our 2027 plan includes [budget] for ChatGPT ads with a target of
[target, e.g. conversions or revenue].

Attached is our ChatGPT ads performance export by week (impressions, clicks,
spend, conversions, revenue) for [date range].

Similarweb's panel data put ChatGPT ad click-through rate at 0.80% worldwide
and 0.51% in the US in the week of 23 November 2026, down from about 1.3% in
late July.

1. Work out our own click-through rate for the most recent four weeks in the
   file, and for July if the file covers it.
2. Re-forecast clicks, conversions and revenue for the 2027 budget at three
   click rates: our latest four-week rate, 0.80% and 0.51%. Keep our own
   conversion rate and revenue per conversion from the latest four weeks.
3. Give me a table with the columns: Scenario | Click-through rate | Clicks |
   Conversions | Revenue | Gap to target.

State every assumption. If a figure you need isn't in the file, say so and
leave the cell blank rather than estimating it.
```

### 2. Work out a parity bid for ChatGPT ads

```text
I want to know the highest cost per click we can pay for ChatGPT ads before a
ChatGPT click earns less per pound spent than a Google Search click.

Attached are two exports for the same period, [date range]:
- Google Search ads by campaign: clicks, cost, revenue
- ChatGPT ads by campaign: clicks, cost, revenue

1. Calculate revenue per click and return on ad spend for each channel
   overall and for each campaign.
2. Calculate the parity cost per click for ChatGPT, the price at which a
   ChatGPT click returns the same revenue per pound spent as our Google Search
   average.
3. List every ChatGPT campaign whose current cost per click is above parity,
   in a table with the columns: Campaign | Current CPC | Parity CPC |
   Difference | Revenue per click.

Flag any campaign with too few clicks to judge (fewer than [number]) instead
of ranking it. Don't fill gaps with industry benchmarks, and say what the data
couldn't tell you.
```

### 3. Build the weekly ChatGPT prompt check

```text
I run marketing for [brand] at [website], selling [one line on what you sell]
in [market]. I want a weekly check of what ChatGPT shows our buyers, including
which brands appear as sponsored ads and which appear in the answer itself.

Attached is a Search Console queries export for the last three months and a
list of our product categories.

1. Write twenty prompts a buyer in [market] might type into ChatGPT when
   choosing a product in our categories. Base them on the real queries in the
   file, rewritten the way people ask an assistant, and cover the categories
   in proportion to search demand.
2. Build a log sheet with the columns: Week | Prompt | Brands shown as ads |
   Brands named in the answer | Our brand present (ad / answer / no) | Notes.
3. Add a short instruction for the person running it: use a free account,
   signed in, in [market], and record what appears without clicking any ad.

Tell me which categories had too few queries to write good prompts for.
```
