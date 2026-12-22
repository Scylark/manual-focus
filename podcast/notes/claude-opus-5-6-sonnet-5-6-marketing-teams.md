---
post: claude-opus-5-6-sonnet-5-6-marketing-teams
title: "What Claude Opus 5.6 and Sonnet 5.6 mean for marketing teams"
chapters:
  - title: "Cold open"
    at: "The most tedious job in any marketing team is checking"
  - title: "What Anthropic released"
    at: "Then start with the facts"
  - title: "The checking results"
    at: "So let's get to the checking"
  - title: "Visuals built in code"
    at: "Which is the other half of the story"
  - title: "Free plan and brand tracking"
    at: "Let's talk about the free plan"
  - title: "Get AI on this"
    at: "Get AI on this. First"
  - title: "What we don't know"
    at: "What don't we know yet"
  - title: "The takeaway"
    at: "So the takeaway"
---

James and Hannah talk through Anthropic's release of Claude Opus 5.6 and
Claude Sonnet 5.6 on 21 December 2026. Prices are unchanged and Sonnet 5.6 is
now the default on Claude's Free plan. Anthropic's testers report that Sonnet
5.6 found 94% of planted errors in 540 pages of documents and got all 1,048
slide-deck edits right, which makes it a strong candidate for the checking
work most marketing teams still do by hand. They cover what Opus 5.6 adds for
visual prototyping, why a Claude brand-tracking baseline from before 21
December is now out of date, and three jobs to hand to AI.

## Get AI on this

Paste these into whichever AI assistant you use. Swap the bracketed parts for
your own details. The first and third need file uploads. The second needs an
assistant that can run on a schedule, and it gives the cleanest result when
you run it in the assistant whose answers you are tracking.

### 1. Run a checking trial on work you already know

```text
I run marketing at [brand]. I want to know whether an AI model can take over
the proofing pass on our decks and reports.

Attached is [a recent board deck / monthly performance report] in which our
team has already found the mistakes. I have kept our list of those mistakes
to one side and will share it after your first pass.

Pass 1. Review the attached document as a careful editor. List every error
you find in a table with the columns Page or slide | What is wrong | Type
(number, fact, spelling, consistency, brand, layout) | Suggested fix. Only
flag something you can point to in the document. Do not guess at numbers you
cannot check against another part of the file.

Pass 2. When I paste our list of known mistakes, compare it with yours and
give me three lists, Caught (on both lists), Missed (on ours only) and
Flagged only by you. For each item flagged only by you, say whether it is a
real error I may have missed or a mistake on your part, and how confident you
are.

Finish with one line giving the share of our known mistakes you caught.
```

### 2. Re-baseline how the assistant describes your brand

```text
Set this up as a routine that runs every other Monday morning.

I run marketing at [brand], which sells [one line on what you sell] in
[market]. These are the questions our buyers ask before they choose a
supplier: [paste 10 to 20 unbranded questions].

Below them are the answers we logged before 21 December 2026: [paste the
earlier results, or write "none"].

Ask yourself each question three separate times, as a new conversation each
time if you can. For each run, record which brands you name, in what order,
and whether [brand] appears.

Give me a table with the columns Date | Question | Run | Brands named in
order | [brand] named? (yes/no, position). Then a summary table with the
share of runs that name [brand] for each question, next to the earlier
figure if I gave one.

Say plainly where you could not run a question fresh, or where you relied on
web search rather than what you already know, and do not fill any gap with
an estimate.
```

### 3. Draft one landing page in several directions

```text
I run marketing at [brand]. We have a landing page for [January campaign or
product] at [URL] and I want to see a few different directions before our
designer starts.

Attached are the campaign brief, our brand guidelines and a screenshot or the
HTML of the current page.

Build three or four working versions of the page as a single HTML file with a
simple switcher at the top to flip between them. Each version should follow
the brand guidelines on colour, type and tone, keep every claim and price
from the brief exactly as written, and take a clearly different approach to
layout and hierarchy. Under the switcher, give each version a one-line name
and a sentence on who it is designed to persuade.

List any copy you had to invent because the brief did not supply it, and any
brand rule you could not follow, so a person can check them before anything
ships.
```
