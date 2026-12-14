---
post: product-management-for-vibe-coders
title: "Product management for vibe coders, from instinct to evidence"
chapters:
  - title: "Cold open"
    at: "Product decisions used to start with a requirements document"
  - title: "What vibe coding is"
    at: "Start with the term"
  - title: "Why build before you plan"
    at: "That's not new, though"
  - title: "The build-to-learn loop"
    at: "So what stops it being a mess"
  - title: "When to switch stages"
    at: "Which brings us to the part people miss"
  - title: "The evidence stage"
    at: "The slower stage"
  - title: "Where people go wrong"
    at: "Where do people get the timing wrong"
  - title: "Get AI on this"
    at: "Get AI on this"
  - title: "What we don't know, and the takeaway"
    at: "What don't we know"
---

James and Hannah talk through how vibe coders should make product decisions. While nobody relies on the product, building a feature is the cheapest test there is. Once people do, the job changes to testing each idea before it gets built. They cover the research behind building first and the four signs that it's time to switch. Then they explain why a synthetic panel narrows the options while real interviews confirm them. They finish with three jobs to hand to AI.

## Get AI on this

Paste these into whichever AI assistant you use, then swap the bracketed parts for your own details. None of them needs web browsing.

### 1. Set the time budget and the test before you build

```text
I'm building [product], [one line on what it does and who it's for]. It's at
an early stage and [number] people use it today.

I'm thinking of building this feature next:
[describe the feature in two or three sentences]

What the product already does:
[list the current features in a few lines]

Help me decide whether to build it and how to judge it. Give me:
1. How hard it is to build, as a rough number of days for one person working
   with an AI coding tool, with the parts most likely to take longer.
2. What it adds to the core feature, in one sentence, or "nothing much" if it
   only sits next to it.
3. A time budget I should commit to before starting, and what I'd cut first
   to stay inside it.
4. One success test I can check after two weeks, written as "this works if
   [measurable thing] happens by [date]".

Base this only on what I've told you. Where you'd need to see the code, the
usage data or the users to be sure, say so instead of guessing.
```

### 2. Argue against the feature

```text
My product [product] is used by [who uses it] to [the job it does for them].
People rely on it for [what they'd miss if it broke].

I'm planning to ship this feature:
[describe the feature]

Make the strongest case against shipping it. Give me:
1. Who loses if I ship it, and what they lose.
2. What it could break or slow down for people who rely on the product today.
3. The simpler option I may be overlooking, including doing nothing.
4. The one piece of evidence that would change your mind, and how I could get
   it cheaply before building.

Write it as a short memo under 300 words. Don't soften it. Where your argument
rests on assumptions about my users that I haven't given you, say which ones.
```

### 3. Write interview questions about past behaviour

```text
I want to interview [type of user] about [the problem I think my product
solves]. I don't want to ask about my idea, because people tend to be polite
about ideas.

Write me five interview questions that ask about the last time they actually
had this problem. Each question should be about a specific past event, not a
hypothetical or an opinion about the future. For each one, add a follow-up
question that digs into what they did, what it cost them and what they tried
instead.

Then list three things I should listen for in the answers that would tell me
the problem is real and worth solving, and three that would tell me it isn't.

Don't mention my product or the feature in any question. If the problem I've
described is too vague to write specific questions about, say so and ask me
what's missing.
```
