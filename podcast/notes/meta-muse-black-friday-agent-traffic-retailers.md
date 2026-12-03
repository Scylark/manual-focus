---
post: meta-muse-black-friday-agent-traffic-retailers
title: "What Meta's Muse on Black Friday means for UK retailers"
chapters:
  - title: "Cold open"
    at: "On Black Friday, more than half of the AI agents"
  - title: "What Meta launched"
    at: "Meta first. What did it launch"
  - title: "The Black Friday numbers"
    at: "Then Black Friday"
  - title: "Can Muse get through your checkout?"
    at: "That's one product making up more than half"
  - title: "Paid social and smaller brands"
    at: "What about paid social"
  - title: "Our view and the regulators"
    at: "Our view is that UK retailers should treat Muse"
  - title: "Get AI on this"
    at: "So what do you hand over"
  - title: "What we don't know"
    at: "What don't we know"
  - title: "The takeaway"
    at: "So the takeaway. Before the last Christmas order date"
---

James and Hannah talk through Meta's Muse, the personal AI agent Meta
announced for UK adults on 23 November 2026, and DataDome's early Black Friday
figures, which put Muse at 53% of AI agent traffic on the retail sites it
protects. They cover the 15 UK launch partners, why bot rules that distrust
cloud traffic can turn Muse shoppers away at checkout, why Muse conversations
don't feed Meta's ad systems, what the UK regulators said, and three jobs to
hand to AI before the last Christmas order date.

## Get AI on this

Paste these into whichever AI assistant you use: ChatGPT, Claude, Gemini or
Copilot. Swap the bracketed parts for your own details. The first needs an
assistant that can browse the web. The second needs file uploads and, to run
weekly, an assistant that can run on a schedule.

### 1. Walk your checkout the way an agent would

```text
I run ecommerce for [brand] at [website], selling mainly in [market].

AI shopping agents such as Meta's Muse now browse retailers' websites and
complete purchases for shoppers, with the shopper approving the purchase.
Anything that stops an automated browser on our path to purchase could cost
us an order.

Visit these pages in order, as a new visitor with no account:
[product page URL]
[basket URL]
[checkout URL]

At each step, list everything that could stop or slow an automated browser,
for example a CAPTCHA or bot challenge, a forced account or sign-in, a cookie
wall, a pop-up or overlay, a required field with unclear format, or content
that only loads after scrolling or clicking.

Give me a table with the columns: Step | Page URL | Obstacle | What it does |
Likely to stop an agent (High / Medium / Low) | Suggested fix.

Do not enter payment details or place an order. If a page blocked you or you
couldn't load part of it, say so in the table rather than guessing what was
there.
```

### 2. Count the agent sessions at checkout

```text
I run ecommerce for [brand] at [website]. I want to estimate how many
checkout sessions come from AI shopping agents rather than people browsing
themselves.

Attached is an export of sessions that reached our basket or checkout pages
over the last [number] weeks, with these columns where we have them:
[date, session ID, network or ASN, IP type (residential / data centre),
source / medium, landing page, pages viewed, previous visits, order placed
(yes / no)].

Flag sessions that look like agents, for example traffic from data-centre or
cloud networks, with no ad click or referral, no previous visit, and a very
short path from product page to checkout. Explain the rule you used.

Give me:
1. A weekly table with the columns: Week | Checkout sessions | Likely agent
   sessions | Share of total | Likely agent sessions that placed an order.
2. A list of the networks that sent the most likely agent sessions.

These are estimates. Say which columns were missing and how that limits the
result, and don't label any session as a specific agent such as Muse unless
the data names it.
```

### 3. Make product pages readable for agents

```text
I run ecommerce for [brand] at [website], selling mainly in [market].

AI shopping agents read our product pages to decide whether to buy for a
shopper. They need stock, delivery and returns information in plain text on
the page, not hidden behind a pop-up, tab or image.

Here are our top [number] product pages:
[list of URLs, or attach the saved pages]

For each page, check whether these are visible as plain text without
clicking anything: whether the item is in stock, the delivery date or the
last order date for Christmas delivery, the delivery cost, and the returns
policy.

Give me a table with the columns: URL | In stock shown | Christmas delivery
cut-off shown | Delivery cost shown | Returns policy shown | Missing line of
text to add.

Mark anything you couldn't see or load as "couldn't check" rather than
"missing".
```
