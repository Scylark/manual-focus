---
post: evaluating-ai-tools-without-falling-for-the-demo
title: "How to evaluate AI tools without falling for the demo"
chapters:
  - title: "Cold open"
    at: "Every AI tool demo goes well"
  - title: "The scorecard, starting with workflow fit"
    at: "So what goes on the scorecard"
  - title: "Wrappers and model retirements"
    at: "Model dependence. Explain what a wrapper is"
  - title: "When the key person leaves"
    at: "Documentation next"
  - title: "Power users and the four-week pilot"
    at: "Then the power user"
  - title: "Get AI on this"
    at: "So, get AI on this"
  - title: "What the article can't tell you"
    at: "Hannah, what can't the article tell us"
  - title: "The takeaway"
    at: "So the takeaway"
---

James and Hannah talk through our May 2026 guide to judging AI tools, updated
in November. The test is whether your team is still using a tool six weeks
after onboarding, and they work through the five checks that predict it: how
the tool fits the workflow, what happens when the model it wraps is retired
(Anthropic promises at least sixty days' notice), who owns the documentation,
what a daily user says, and a four-week pilot run by your most sceptical
operator. They finish with two jobs to hand to AI.

## Get AI on this

Paste these into whichever AI assistant you use: ChatGPT, Claude, Gemini or
Copilot. Swap the bracketed parts for your own details. The first needs file
uploads and, for the model check, an assistant that can browse the web; the
second should run on a schedule if your tool allows it.

### 1. Prepare the vendor scorecard

```text
I run marketing for [brand] and we're considering [tool name] for [the job we
want it to do]. Our team works mainly in [list the tools where our content and
work already live].

Attached are the vendor's sales materials, help documentation and anything
they've told us in writing: [attach].

Score the tool on five tests, using only what's in these documents:
1. Integration: where do its inputs come from and where do its outputs land?
   Does it connect to the tools we already use, or does it need copy-paste in
   and out of a separate dashboard? Does it keep context between sessions?
2. Model dependence: which underlying model does it run on, and what has the
   vendor said about adopting new models?
3. Documentation: who maintains the workflow documentation, and when was it
   last updated?
4. Power user: has the vendor offered a customer who uses it daily, or only
   case studies?
5. Pilot: does the vendor allow a four-week trial for one person on real work?

Give me a table with the columns: Test | What the documents say | Red flag?
(yes / no / unknown) | Question to ask on the next call.

Then, if you can browse, look up the underlying model on its provider's
deprecations page and note any announced retirement date. Mark anything the
documents don't answer as "unknown" rather than assuming, and say if you
couldn't check the provider's page.
```

### 2. Summarise the pilot every week

```text
Set this up as a routine that runs every Friday for four weeks.

[Name], our most sceptical operator, is piloting [tool name] solo on real work
for four weeks. Each day they write a few lines on what they used it for, how
long it took, and what got in the way.

Each Friday I'll attach that week's notes, plus the previous weeks' summaries.

Give me a one-page summary with:
- Tasks it was used for this week, and how many days it was used
- Where the friction was (copy-paste, missing context, errors, workarounds)
- A comparison with earlier weeks: is use rising, steady or dropping?
- Anything the notes suggest about whether it would survive a wider rollout

In week four, add a draft outline for their one-page memo with headings only:
what it's for, what broke, whether it stays, and how widely it should go. Leave
the verdict blank for them to write.

Use only what's in the notes. If a day has no entry, say so rather than
assuming the tool wasn't used.
```
