---
post: search-console-multimodal-lens-reporting
title: "What Google's Lens data in Search Console means for SEO teams"
chapters:
  - title: "Cold open"
    at: "Somebody points their phone at a pair of trainers"
  - title: "What Google added"
    at: "What did Google add"
  - title: "New data, not moved data"
    at: "Was this traffic hiding inside the Web numbers"
  - title: "Which brands should look first"
    at: "Who should actually care"
  - title: "Country, device and the AI report"
    at: "Let's do country and device"
  - title: "Get AI on this"
    at: "So, get AI on this"
  - title: "What the data can't tell you"
    at: "Hannah, what can't this data tell us"
  - title: "The takeaway"
    at: "So the takeaway"
---

James and Hannah go back over the multimodal search type Google added to
Search Console on 24 September 2026, which shows the pages people reach when
they search with an image through Google Lens, Circle to Search, image uploads
or Chrome's "Search this image". They cover why the data is new to the report
rather than moved out of Web, which brands should look first, the merchandising
problem it can expose when camera traffic lands on a reseller or an old page,
what the generative AI report adds, and three jobs to hand to AI.

## Get AI on this

Paste these into whichever AI assistant you use: ChatGPT, Claude, Gemini or
Copilot. Swap the bracketed parts for your own details. All three need file
uploads, and the third should run on a schedule if your tool allows it.

### 1. Rebase your comparisons

```text
I run SEO for [brand] at [website], selling mainly in [market].

On 24 September 2026 Google added a multimodal search type to the Search
Console performance report, covering searches that start with an image. Google
says this data wasn't previously in the counts, so it can make impressions look
higher than before without any change in rankings.

Attached are two Search Console performance exports by page, by month, for
[start month] to [end month]:
- one with the Web search type, no filter
- one with the Web search type filtered to text-based

1. For each month, give me a table with the columns: Month | Web impressions
   (all) | Text-based impressions | Difference | Difference as a share of all.
2. Then list the 20 pages with the biggest gap between the two exports from
   September 2026 onwards.
3. In two or three sentences, say how much of any change since September is
   the new multimodal data rather than a change in text search.

If the exports cover different periods or pages, say so rather than lining
them up by guesswork.
```

### 2. Find the wrong landing pages

```text
I run SEO for [brand] at [website]. We sell physical products that people
photograph, and Google now shows in Search Console which of our pages appear
when someone searches with an image (Google Lens, Circle to Search, image
uploads, Chrome's "Search this image").

Attached are:
- a Search Console export of pages for the last 28 days, Web search type
  filtered to multimodal, with impressions and clicks
- our current product list with product names and URLs: [attach]

1. Sort the pages by impressions.
2. Mark each page as: current product page / old or discontinued product /
   article or guide / other.
3. For every page that isn't a current product page, suggest which current
   product page the camera traffic should probably reach, based on the URL and
   page title.

Give me a table with the columns: URL | Impressions | Clicks | Page type |
Likely product | Suggested current product page.

There's no query data for these searches, so you can't know what was
photographed. Mark your match as a guess, and write "can't tell" where the URL
gives you nothing to go on.
```

### 3. Keep a monthly multimodal baseline

```text
Set this up as a routine that runs on the first working day of each month.

I run SEO for [brand] at [website]. Each month I'll attach two Search Console
exports for the previous month:
- the performance report, Web search type filtered to multimodal, by country
  and by device
- the generative AI features report with the multimodal filter applied, by
  page

1. Give me a table with the columns: Month | Country | Device | Multimodal
   impressions | Multimodal clicks | Change on last month.
2. Give me a second table: Month | Page | Impressions in AI features from
   image searches | Change on last month.
3. Name the three countries where multimodal impressions grew most, and say
   whether mobile drove it.

Keep a running log so each month adds to the last. The generative AI report
has no click data, so don't estimate clicks for it. If a month's export is
missing or a column isn't there, say so in that row.
```
