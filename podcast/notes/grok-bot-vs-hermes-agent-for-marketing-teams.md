---
post: grok-bot-vs-hermes-agent-for-marketing-teams
title: "Grok Bot vs Hermes Agent, which suits a UK marketing team?"
chapters:
  - title: "Cold open"
    at: "Back in August, two AI agent products"
  - title: "What Grok Bot is"
    at: "Start with Grok Bot"
  - title: "What Hermes Agent is"
    at: "And Hermes Agent"
  - title: "Data, setup and brand risk"
    at: "So for a UK marketing team, what's the deciding question"
  - title: "How to trial an agent"
    at: "How should a team actually trial one"
  - title: "Get AI on this"
    at: "So, get AI on this"
  - title: "What's still unclear"
    at: "Hannah, what's still unclear"
  - title: "The takeaway"
    at: "So the takeaway"
---

James and Hannah revisit our comparison of Grok Bot, the managed team of
agents from SpaceXSI, and Hermes Agent, the free, self-hosted agent from Nous
Research, as it stood on 11 November 2026. They cover what each product does,
why the deciding question for a UK marketing team is where the work happens and
who holds the data, how Ofcom's open investigation into X belongs in a board
risk note, how to trial an agent on one weekly job, and three jobs to hand to
AI along the way.

## Get AI on this

Paste these into whichever AI assistant you use: ChatGPT, Claude, Gemini or
Copilot. Swap the bracketed parts for your own details. The second should run
on a schedule if your tool allows it.

### 1. Map the systems a weekly job touches

```text
I run marketing at [brand], a UK team of [size]. We're about to trial an AI
agent on one recurring job: [describe the job, for example a weekly
competitor digest or a paid-media report].

Below are the steps a person follows to do this job today, and the list of
tools our team uses: [paste both].

1. List every system the job touches, in the order the steps use them.
2. For each, say what an agent would need to do there: read only, or create,
   change or delete.
3. Mark whether the system holds personal data (customer names, emails,
   behaviour, anything UK GDPR covers), based on what the system is for.

Give me a table with the columns: Step | System | Agent access needed (read /
write) | Holds personal data? (yes / no / check) | Notes.

Then list the systems where read-only access would be enough. Where you can't
tell whether a system holds personal data, write "check" rather than
guessing; our data protection lead will confirm that column.
```

### 2. Score the agent against a person for four weeks

```text
Set this up as a routine that runs once a week for four weeks.

We're piloting an AI agent on [the job]. Each week I'll attach:
- the agent's output for the week
- the version a person on our team produced for the same week
- our scoring rubric: [paste it, for example accuracy, completeness, follows
  the brief, needs editing, each scored 1 to 5]

1. Score both versions against each line of the rubric.
2. List every factual difference between them, and say which version the
   source data supports where you can see the source.
3. Note the time the person says they spent checking the agent's output:
   [add the figure each week].

Give me a table with the columns: Week | Rubric line | Agent score | Person
score | Differences found. Keep a running log so each week adds to the last.

At the end of week four, summarise the trend in five sentences or fewer. Don't
make the keep-or-drop decision; set out the evidence for the person who will.
If you couldn't verify a fact against a source, say so in that row.
```

### 3. Draft the AI use policy entries

```text
I run marketing at [brand], a UK team. We're adding two AI agents to our AI
use policy before anyone connects them to company tools.

Attached is our current AI use policy. Here's what we know about each product:
- Grok Bot, from SpaceXSI: a managed service whose agents run on SpaceXSI's
  cloud computers and sign in to our tools, so the data they touch is open to
  a third party's agent. Ofcom opened an Online Safety Act investigation into
  X over Grok on 12 January 2026; it was still open with no finding at its
  October 2026 update.
- Hermes Agent, from Nous Research: open source and self-hosted, so it runs
  on a server we control with a model we choose. No service-level agreement
  for the open-source version.

Draft one policy entry for each, in the style of our existing policy, covering:
what it may be used for, which systems it may connect to and at what access
level, what it must never touch, who owns it, and when the entry is reviewed.

Leave [owner], [systems allowed] and [review date] as blanks for us to fill.
Note the open Ofcom investigation in the Grok Bot entry. Don't add facts about
either product beyond what's above; if the policy needs something you don't
know, flag it as a question.
```
