---
post: chatgpt-ads-measurement-visual-ads
title: "What ChatGPT's new ad measurement tools mean for paid teams"
chapters:
  - title: "Cold open"
    at: "A new ad channel usually lives in its own dashboard"
  - title: "What OpenAI announced"
    at: "Start with what OpenAI announced"
  - title: "Why measurement sets the budget"
    at: "So why does a list of vendor logos matter"
  - title: "Can you trust view-through?"
    at: "Now, view-through"
  - title: "The case studies and the first outside study"
    at: "What about the case studies"
  - title: "Test budget and the creative catch"
    at: "Our view is to keep ChatGPT Ads at test budget"
  - title: "Get AI on this"
    at: "So, get AI on this"
  - title: "What OpenAI didn't say"
    at: "Hannah, what didn't OpenAI say"
  - title: "The takeaway"
    at: "So the takeaway"
---

James and Hannah talk through the measurement changes OpenAI made to ChatGPT
Ads on 5 October 2026: ten attribution partners, three conversion data
integrations, early geo-lift work on incrementality, and a visual ad format
tested in the US during image generation. They cover why shared reporting
puts ChatGPT into the budget conversation, why one-day view-through numbers
need care, how far to trust OpenAI's three hand-picked case studies, what the
first outside study of ChatGPT ad returns added in November, why creative
enhancements need fixing before a test, and three jobs to hand to AI.

## Get AI on this

Paste these into whichever AI assistant you use: ChatGPT, Claude, Gemini or
Copilot. Swap the bracketed parts for your own details. All three need file
uploads, and the first should run on a schedule if your tool allows it.

### 1. Split view-through from click-through every month

```text
Set this up as a routine that runs on the first working day of each month.

I run paid media for [brand] in [market]. We buy ChatGPT Ads with a
[number]-day click-through attribution window and a one-day view-through
window. View-through conversions happen after someone sees an ad without
clicking, and they can flatter a channel whose users were close to buying
anyway, so I want them reported separately.

Attached is last month's ChatGPT Ads conversion export, with each conversion's
date, value, attribution type (click-through or view-through) and, where
available, the time between impression or click and conversion.

1. Give me a table with the columns: Month | Click-through conversions |
   Click-through value | View-through conversions | View-through value |
   View-through share of total conversions.
2. For view-through conversions, show how many came within one hour of the
   impression and how many later, if the export has that timing.
3. Compare with previous months if I attach them, and flag any month where
   the view-through share moved by more than [threshold] points.

If a field is missing, say which and leave that cell blank rather than
estimating.
```

### 2. Draft a holdout test before any increase in spend

```text
I run paid media for [brand] in [market]. Before we increase ChatGPT Ads
spend, I want a geo-based holdout test: some regions see ChatGPT ads, matched
regions don't, and we compare sales.

Attached are:
- weekly sales by region for the last 12 months
- our planned ChatGPT Ads test budget and duration: [budget, weeks]

1. Suggest test and holdout regions that are well matched on past weekly
   sales and trend. Explain how you matched them.
2. Propose a success threshold for incremental sales that the test would
   need to show, and say what size of effect the test could realistically
   detect with this budget and duration.
3. List what must stay fixed during the test, including other channels'
   spend in those regions and the ChatGPT Ads creative enhancements setting.
4. Give me a one-page plan with the columns: Region | Group (test or
   holdout) | Weekly sales last 12 months | Notes.

Finance and our team will set the final threshold. If the data is too thin
to match regions reliably, say so rather than forcing a design.
```

### 3. Shortlist images for the visual ad format

```text
I run creative for [brand], selling [what you sell]. OpenAI is testing a
visual ChatGPT ad format, shown while a user is generating an image, that
shows a product in use or the experience a service offers. It's a US test
for now, and I want a shortlist ready in case it opens to [market].

Attached is our image library export with a file name and description for
each image.

1. Sort every image into one of: product in use | experience | pack shot or
   plain product | other.
2. From the first two groups, shortlist the 20 strongest for a viewer who is
   already picturing something, such as a room or an outfit.
3. Give me a table with the columns: File name | Group | What it shows |
   Why it's on the shortlist | Usage rights noted (yes / no / unknown).

Work only from the descriptions I give you. If a description is too vague to
sort, put it under "other" and say why.
```
