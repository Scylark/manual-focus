---
post: owned-channels-website-to-platform
title: "Owned channels in the AI era, from website to platform"
chapters:
  - title: "Cold open"
    at: "Back in April we argued"
  - title: "What has changed for websites"
    at: "So what's actually changed"
  - title: "Testing without hurting search"
    at: "the first worry I'd hear from an SEO lead"
  - title: "Pages built for AI answers"
    at: "What about the AI side"
  - title: "Brochure site or platform site"
    at: "Let's make the difference concrete"
  - title: "The weekly test loop"
    at: "Here's my worry, though"
  - title: "Get AI on this"
    at: "So, get AI on this"
  - title: "Where it stops, and the takeaway"
    at: "Hannah, where does the piece stop"
---

James and Hannah go back through the first piece in our series on how AI
changes each channel, first published in April 2026 and updated in November:
why a brand website should run like a product that ships and tests every week
rather than a site rebuilt every few years. They cover the three changes behind
that (rapid prototyping, pages as surfaces for AI answers, and headless
content), how Google's A/B testing guidance keeps weekly tests from hurting
search, the difference between a brochure site and a platform site, and the
five-step weekly test loop, plus three jobs to hand to AI to get it running.

## Get AI on this

Paste these into whichever AI assistant you use. Swap the bracketed parts for
your own details. The first two need file uploads; the third needs an
assistant that can open web pages, and should run on a schedule if your tool
allows it.

### 1. Pick the page and the week's test

```text
I run marketing for [brand] at [website], selling mainly in [market]. We're
starting a weekly test loop on our website: each week we test one change
against the live version of one page, and the winner becomes the new baseline.

Attached is our analytics export of conversion pages for the last 3 months,
with sessions, conversions and revenue for each URL.

1. Rank the pages by revenue and give me the top ten in a table with the
   columns: URL | Sessions | Conversions | Conversion rate | Revenue.
2. For the top page, suggest five tests that each change one thing only,
   such as a new headline or a shorter form.
3. For each test, give: What changes | Why it might win | The one metric
   that decides it | Anything that would make the result hard to read in a
   week (for example low traffic).

Don't pick the test for us; a person decides. If a page's revenue or
conversions aren't in the export, mark it "not in data" rather than
estimating.
```

### 2. Draft the variant and an SEO-safe test set-up

```text
I run marketing for [brand] at [website]. This week we're testing one change
on [page URL]: [describe the change, for example a shorter headline].

Attached are the live page's copy and our brand voice guide.

1. Draft the variant page with only that change made, in our brand voice.
   Mark every line you changed.
2. Give me a set-up checklist based on Google Search Central's guidance on
   A/B testing:
   - a rel="canonical" tag on the variant URL pointing at the original
   - 302 (temporary) redirects, not 301s, if the test redirects
   - the same content for Googlebot as for people, so it isn't cloaking
   - a date to remove the test URL and scripts once the test ends
3. List anything in the draft that a person must check before it goes live,
   such as prices, claims or legal wording.

If you can't confirm something about our set-up from what I've attached, say
so rather than assuming it's in place.
```

### 3. Check that each key page answers one question first

```text
Set this up as a routine that runs on the first working day of each month.

I run marketing for [brand] at [website]. Each important page on our site
should be the clearest source on one specific question, with the answer in
its first paragraph, for buyers and for AI answers that read the page.

Here are our 20 most important URLs: [paste the list].

For each page:
1. Name the single question the page should answer.
2. Quote its first paragraph.
3. Say whether that paragraph answers the question directly (yes / partly /
   no).
4. Where it's partly or no, draft a new opening paragraph of under 60 words
   that answers it in plain language.

Give the results as one table with the columns: URL | Question | Answered
first? | Note, followed by the drafted paragraphs. If a page wouldn't load or
the answer sits in a PDF, behind a login or in an image, say so in that row
rather than guessing.
```
