---
post: microsoft-clarity-agent-analytics-marketers
title: "What Microsoft Clarity's AI agent reports mean for marketers"
chapters:
  - title: "Cold open"
    at: "When an AI agent gives up halfway through your checkout"
  - title: "What Microsoft added"
    at: "So what did Microsoft add"
  - title: "What agents do on a site"
    at: "What do agents do when they land, then"
  - title: "Who owns agent checkout"
    at: "So who owns this"
  - title: "Brand Agents and Copilot"
    at: "Now, Brand Agents"
  - title: "Get AI on this"
    at: "So, get AI on this"
  - title: "What Clarity doesn't tell you"
    at: "Hannah, what doesn't Clarity tell you"
  - title: "The takeaway"
    at: "So the takeaway"
---

James and Hannah talk through the AI agent reports Microsoft added to its free
Clarity analytics on 4 November 2026: the Agent Activity dashboard, simulation
assessments that send an agent through a task on your site, Brand Agents
putting Shopify and WooCommerce products into Copilot, Bing and MSN, and Ask
Clarity. They cover Microsoft's study of 5.23 million agentic sessions, why a
failed agent checkout belongs to the ecommerce manager rather than SEO, how to
decide on publishing a catalogue to Copilot, and three jobs to hand to AI. The
post was written before Black Friday, and the episode notes that the checks
still apply after it.

## Get AI on this

Paste these into whichever AI assistant you use: ChatGPT, Claude, Gemini or
Copilot. Swap the bracketed parts for your own details. All three need file
uploads, and the first should run on a schedule if your tool allows it.

### 1. Report agents as their own segment

```text
Set this up as a routine that runs on the first working day of each month.

I run ecommerce for [brand] at [website], selling mainly in [market]. Microsoft
Clarity now reports sessions from AI agents separately, through its Agent
Activity dashboard. I want agent sessions kept out of the human conversion
rate we report to the leadership team.

Attached are:
- last month's Clarity Agent Activity export (agent sessions over time,
  which agents, and the actions they reached)
- last month's analytics export of sessions and conversions by day

1. Give me a table with the columns: Week | All sessions | Agent sessions |
   Agent share | Agent checkouts | Agent form submissions | Human sessions |
   Human conversions | Human conversion rate.
2. Show how the reported conversion rate changes when agent sessions are
   removed.
3. List which agents visited and their share of agent sessions.

Clarity counts a session that mixes an agent and a person handing over as
one agent session, so label agent checkouts as "sessions involving an agent"
rather than purchases by an agent. If the two exports don't line up by date
or definition, say where rather than forcing a match.
```

### 2. Turn simulation results into developer tickets

```text
I run ecommerce for [brand] at [website]. We ran Microsoft Clarity simulation
assessments, which send an AI agent through a task on our site and report
whether it finished, how long it took, how many interactions it needed and
where it struggled.

Attached are the results for these tasks: [for example guest checkout,
checkout with a discount code, delivery selection, our main enquiry form].

For each task where the agent failed or struggled:
1. Name the step where it stalled and what was on that step (for example a
   pop-up, address finder, CAPTCHA or multi-step validation), using only
   what the results show.
2. Write a ticket for our developer with: Title | Page and step | What the
   agent tried | What went wrong | Suggested fix | How to retest.

Then give me a summary table with the columns: Task | Completed (yes/no) |
Time taken | Interactions | Stalling step.

Our team will decide the order of fixes. Where the results don't show why the
agent stalled, say so rather than guessing.
```

### 3. Brief legal on Brand Agents

```text
I run ecommerce for [brand], a [Shopify / WooCommerce] store in [market]. We're
deciding whether to switch on Microsoft Clarity Brand Agents, which can put
our products into Copilot, Bing and MSN. Accepting its terms publishes our
catalogue to Microsoft Merchant Center, conversation data is shared with
Microsoft, and merchants must add Microsoft's disclosure wording to their
privacy statement.

Attached are:
- the current Brand Agents terms and documentation: [attach or paste]
- our privacy policy and data-sharing policy

Give me a one-page brief for our legal team with:
1. A table with the columns: Topic | What the Brand Agents terms say | What
   our policy says | Conflict or gap (yes/no) | Note.
2. The wording we'd need to add to our privacy statement, quoted from the
   terms where they give it.
3. Questions to put to Microsoft before deciding.

Legal will make the decision. Quote the documents rather than paraphrasing
where it matters, and say plainly if anything I've attached is incomplete.
```
