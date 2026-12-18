---
post: paid-channels-bidding-agents
title: "Paid channels in the AI era, when bidding agents face off"
chapters:
  - title: "Cold open"
    at: "In most paid auctions now"
  - title: "How bidding agents work"
    at: "Start with the machines"
  - title: "What the agents reward"
    at: "So what do they reward"
  - title: "Why the manual playbook stalls"
    at: "So what happens to the old way of running paid"
  - title: "Creative and signal"
    at: "So where should a paid team spend its time"
  - title: "Choosing the bid goal"
    at: "Outcome design is the one"
  - title: "The negative space"
    at: "And the negative space is where"
  - title: "Get AI on this"
    at: "So, get AI on this"
  - title: "What the piece doesn't settle"
    at: "Hannah, what doesn't the piece settle"
  - title: "The takeaway"
    at: "So the takeaway"
---

James and Hannah go back through the third piece in our series on how AI
changes each channel, first published in April 2026 and updated in November:
platform bidding agents such as Google's Smart Bidding, Performance Max and
Meta's Advantage+ now make most paid media calls, so the human job moves to
the inputs and the goal. They cover what the agents reward (creative volume,
signal density and the landing page), why the manual playbook stalls, how to
match the bid goal to the deepest outcome you can measure, and the negative
space the agent can't see, plus three jobs to hand to AI.

## Get AI on this

Paste these into whichever AI assistant you use. Swap the bracketed parts for
your own details. All three need file uploads, and the third should run on a
schedule if your tool allows it.

### 1. Audit the feed and the conversion events

```text
I run paid media for [brand] at [website], selling mainly in [market].
Platform bidding agents such as Google's Smart Bidding and Meta's Advantage+
are only as good as the inputs we give them, so I want to find the gaps in
ours.

Attached are:
- our product feed export
- a list of our conversion actions across [platforms], with each one's name,
  what triggers it, whether it carries a value, and whether it's used for
  bidding

1. Product feed: list products with missing, empty or inconsistent fields
   (title, description, price, availability, category, image), as a table
   with the columns: Product ID | Field | Problem | Suggested fix.
2. Conversion events: list events that look duplicated, events with no value
   attached, and events whose names don't say what they measure, as a table
   with the columns: Event | Platform | Problem | Suggested fix.
3. End with the five fixes you'd make first and why.

Don't guess what an event does from its name alone. Where the list doesn't
say, mark it "unclear" so someone who knows our tracking can confirm.
```

### 2. Check each campaign's bid goal against what we can measure

```text
I run paid media for [brand]. The right bid goal depends on the deepest
outcome we can measure reliably:
- no reliable conversions: fix tracking before using Smart Bidding
- conversions without values: Maximise conversions or Target CPA
- revenue per conversion: Maximise conversion value or Target ROAS
- margin per product: value-based bidding on profit margin
- customer lifetime value: value-based bidding on lifetime value

Attached are our campaign list with each campaign's bid strategy, and a
summary of what our conversion tracking records for each campaign (whether
conversions fire reliably, and whether they carry revenue, margin or
lifetime value).

Give me a table with the columns: Campaign | Current bid strategy | Deepest
outcome we can measure | Goal the ladder suggests | Match? (yes / goal too
deep for the data / goal shallower than it could be) | Note.

Don't change anything or recommend a switch as final; a person decides. If
the tracking summary doesn't say what a campaign can measure, say so rather
than assuming.
```

### 3. Watch for paid buying your own brand search

```text
Set this up as a routine that runs every Monday.

I run paid media for [brand]. I don't want our bidding agents buying us out
of our own brand search, spending on searches for our name that we'd
probably win organically.

Each week I'll attach:
- paid search data for brand-term campaigns or keywords: week, spend,
  clicks, impressions
- a Search Console export of organic clicks and impressions for queries
  containing [brand name and variants], by week

Give me a table with the columns: Week | Paid brand spend | Paid brand
clicks | Organic brand clicks | Change in each vs the previous week.

Flag any week where paid brand spend rose while organic brand clicks fell,
and list the brand terms that drove the rise. Don't claim cannibalisation as
proven; describe what the data shows and leave the call to a person. If the
two files cover different weeks or terms, say so.
```
