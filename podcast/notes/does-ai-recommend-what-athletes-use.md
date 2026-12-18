---
post: does-ai-recommend-what-athletes-use
title: "Does AI recommend what athletes actually use?"
chapters:
  - title: "Cold open"
    at: "Strava says the ASICS Novablast"
  - title: "How we tested Strava's claims"
    at: "Disclosure first"
  - title: "The running shoes AI names"
    at: "Start with the shoes"
  - title: "Le Col and the club question"
    at: "Now cycling kit, where it parts ways"
  - title: "Where AI gets its gear advice"
    at: "Which is what our indoor cycling study said"
  - title: "What UK searches say"
    at: "What about the search side"
  - title: "Get AI on this"
    at: "So, get AI on this"
  - title: "What the study can't tell you"
    at: "Hannah, what can't this study tell us"
  - title: "The takeaway"
    at: "So the takeaway"
---

James and Hannah go through the Manual Focus study published on 2 December
2026, which checked Strava's 2026 Year in Sport report for brands against 720
AI answers and UK Google search data. AI agreed with Strava's runners on the
most logged shoe, the ASICS Novablast, but changed its pick when the question
was about value. Le Col's big Strava club didn't make it AI's first pick for
cycling kit, and AI almost never linked to Strava, leaning on review sites
instead. They cover why the two Google search tools disagree, and three jobs
to hand to AI.

## Get AI on this

Paste these into whichever AI assistant you use: ChatGPT, Claude, Gemini or
Copilot. Swap the bracketed parts for your own details. All three need file
uploads; the second also needs an assistant that can browse the web.

### 1. Write the questions your buyers actually ask

```text
I run marketing for [brand], which sells [product category] mainly in
[market]. I want to check what AI engines recommend in our category, using
the questions our buyers ask in their own words. The wording matters: in one
study, "best daily trainer" and "best value" questions about running shoes got
different shoes at the top.

Attached are:
- a sample of our customer reviews
- a sample of customer emails or support tickets with buying questions
- our top 50 search terms from Search Console or our site search

1. Pull out the buying questions people ask, in their wording, not ours.
2. Group them by intent (for example everyday use, value, performance,
   beginner, a specific use case).
3. For each group, write ten questions that don't name any brand, phrased the
   way a buyer in [market] would type or say them.

Give me a table with the columns: Intent | Question | Where the wording came
from (review / email / search term).

Don't invent intents the files don't support. If a group has fewer than ten
real examples to work from, say so and give fewer questions.
```

### 2. Rank the review sites AI cites in your category

```text
I run marketing for [brand] in [product category], [market]. AI answers in
our category lean on review sites, so I want to know which ones matter and
whether we're in them.

Attached is a log of AI answers to our buyers' questions, with the sources
each answer cited: [attach the export from your AI visibility check].

1. Count how many answers cited each website, and each specific page.
2. Rank the pages by the share of answers that cited them.
3. For the top 15 pages, visit each one and say whether it mentions [brand]
   or [product names], and which competitor products it features.

Give me a table with the columns: Page | Site | Share of answers citing it |
Mentions us? (yes / no) | Products featured | Date shown on the page.

If you can't open a page, or it's behind a paywall, mark it "couldn't check"
rather than guessing what it says.
```

### 3. Reconcile Google Trends and Keyword Planner

```text
I run marketing for [brand] in [market]. Google's two free search tools often
disagree: Google Trends shows whether a search is growing (as a share of all
searches, not a count), while Keyword Planner estimates monthly searches as
rounded figures. We read growth from Trends and size from Keyword Planner.

Attached are:
- a Google Trends export of weekly data for our terms over the last 24 months
- a Keyword Planner export of monthly searches for the same terms

1. For each term, work out the change between the latest 12 months and the
   12 before, separately from each tool.
2. Give me a table with the columns: Term | Searches a month (Keyword
   Planner) | Trends change | Keyword Planner change | Do they agree on
   direction? (yes / no).
3. List the terms where the tools disagree on direction first.

Don't fill in a term that's missing from either export; mark it "not in
data". Don't convert Trends figures into search counts.
```
