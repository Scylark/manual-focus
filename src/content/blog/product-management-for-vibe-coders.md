---
title: "Product management for vibe coders, from instinct to evidence"
date: 2026-12-14
tags: ["ai", "go-to-market"]
description: "Vibe coders should build to learn until people rely on the product, then test each idea before building it. How to run both stages and when to switch."
podcast:
  audio: "https://manual-focus-podcast.manual-focus.workers.dev/episodes/product-management-for-vibe-coders-20261214125522.mp3"
  duration: 447
  bytes: 5360371
  published: 2026-12-14
faq:
  - question: "What is vibe coding?"
    answer: "Vibe coding is building software by describing what you want to an AI model in plain language and letting it write the code. Collins Dictionary named it its word of the year for 2025 and defined it as using AI prompted by natural language to help write computer code. Andrej Karpathy, a founding engineer at OpenAI, coined the term."
  - question: "When should a vibe coder start user research?"
    answer: "Start testing ideas before you build them once people rely on your product. The clearest sign is people returning to it without a prompt. Another is when a change could break something they depend on. Until then, a working feature is the cheapest research a vibe coder can do, because people react to something real more honestly than to a description."
  - question: "What is a minimum viable product?"
    answer: "Eric Ries defined a minimum viable product in 2009 as the version of a new product that lets a team collect the most validated learning about customers with the least effort. Ries stressed that the aim is learning, so the right version is whichever one answers a real question about whether people want the product. Vibe coding often lets one person build it alone."
  - question: "Can a synthetic panel replace user interviews?"
    answer: "No. A 2024 study in Political Analysis by James Bisbee and colleagues found that synthetic survey answers from ChatGPT matched the averages of a real survey closely but varied less than real answers. A synthetic panel is useful for screening many options quickly and putting them in order. Interviews with real users then confirm the shortlist and turn up reasons nobody thought to test."
  - question: "What is effectuation in entrepreneurship?"
    answer: "Effectuation is the decision logic Saras Sarasvathy found when she studied 27 expert entrepreneurs, 65% of whom used it. They started with who they were and what they knew. They risked only what they could afford to lose. The Effectuation site contrasts it with the causal logic managers use in predictable situations, where you plan first and execute second."
sources:
  - title: "Vibe coding named word of the year by Collins Dictionary"
    url: "https://www.euronews.com/2025/11/06/vibe-coding-named-word-of-the-year-by-collins-dictionary"
    publisher: "Euronews"
  - title: "Minimum Viable Product, a guide"
    url: "http://www.startuplessonslearned.com/2009/08/minimum-viable-product-guide.html"
    publisher: "Eric Ries, Startup Lessons Learned"
  - title: "Effectuation"
    url: "https://www.effectuation.org/"
    publisher: "Effectuation.org"
  - title: "Set Boundaries, from Shape Up by Ryan Singer"
    url: "https://basecamp.com/shapeup/1.2-chapter-03"
    publisher: "Basecamp"
  - title: "A Leader's Framework for Decision Making"
    url: "https://hbr.org/2007/11/a-leaders-framework-for-decision-making"
    publisher: "Harvard Business Review"
  - title: "Cynefin framework"
    url: "https://en.wikipedia.org/wiki/Cynefin_framework"
    publisher: "Wikipedia"
  - title: "The Four Big Risks"
    url: "https://www.svpg.com/four-big-risks/"
    publisher: "Silicon Valley Product Group"
  - title: "Synthetic Replacements for Human Survey Data? The Perils of Large Language Models"
    url: "https://www.cambridge.org/core/product/B92267DC26195C7F36E63EA04A47D2FE"
    publisher: "Political Analysis, Cambridge University Press"
  - title: "The Mom Test by Rob Fitzpatrick"
    url: "https://www.momtestbook.com/"
    publisher: "Rob Fitzpatrick"
---

Vibe coding is building software by prompting AI in plain language. Collins Dictionary named it its word of the year for 2025. It makes a working feature cheap enough to build as a test. So build to learn while nobody relies on your product. Once people do, test each idea before you build it.

## Key takeaways

- Eric Ries defined a minimum viable product in 2009 as the version that gets a team the most validated learning for the least effort. Vibe coding makes that version cheap for one person to build.
- Saras Sarasvathy studied 27 expert entrepreneurs and found that 65% of them started from what they had instead of a forecast.
- Switch from building on instinct to testing before you build once people rely on the product. From then on a wrong guess costs users rather than a few days of work.
- A 2024 study in Political Analysis found synthetic survey answers from ChatGPT matched real averages closely but varied less than real answers. Use a synthetic panel to narrow options and real interviews to confirm them.

<figure class="dg dg-modes-fig"><div class="dg-head"><span class="dg-kicker">Product decisions for vibe coders</span><span class="dg-title">Build to learn, then test before you build</span></div><div class="dg-modes"><div class="dg-mode dg-mode-build"><div class="dg-mode-top"><span class="dg-mode-tag">Stage 1 · No users yet</span><span class="dg-mode-name">Build to learn</span></div><div class="dg-cycle-wrap"><ol class="dg-list dg-cycle"><li><span class="dg-cyc-n">1</span><span class="dg-cyc-step">Find one gap</span><span class="dg-cyc-how">A job people do badly today</span></li><li><span class="dg-cyc-n">2</span><span class="dg-cyc-step">Build one feature</span><span class="dg-cyc-how">Set a time budget first</span></li><li><span class="dg-cyc-n">3</span><span class="dg-cyc-step">Watch who comes back</span><span class="dg-cyc-how">Against a test you wrote first</span></li><li><span class="dg-cyc-n">4</span><span class="dg-cyc-step">Keep what feeds the core</span><span class="dg-cyc-how">Cut what crowds it</span></li></ol><span class="dg-cycle-mark" aria-hidden="true">↻</span></div><div class="dg-mode-side"><div class="dg-prompt"><span class="dg-label">Ask your AI</span><span class="dg-prompt-line">How hard is this to build? What does it add to the core feature?</span></div><div class="dg-facts"><div class="dg-fact"><span class="dg-label">Who decides</span>Your instinct</div><div class="dg-fact"><span class="dg-label">A wrong guess costs</span>A few days</div></div></div></div><div class="dg-gate"><span class="dg-label">Move to stage 2 when</span><ul class="dg-list dg-gate-list"><li>People come back without a prompt</li><li>A change could break what they rely on</li><li>The next step has several good options</li><li>Someone else needs to see your reasoning</li></ul></div><div class="dg-mode dg-mode-test"><div class="dg-mode-top"><span class="dg-mode-tag">Stage 2 · People rely on it</span><span class="dg-mode-name">Test before you build</span></div><div class="dg-cycle-wrap"><ol class="dg-list dg-cycle"><li><span class="dg-cyc-n">1</span><span class="dg-cyc-step">Frame the question</span><span class="dg-cyc-how">Write what would change your mind</span></li><li><span class="dg-cyc-n">2</span><span class="dg-cyc-step">Screen on a synthetic panel</span><span class="dg-cyc-how">Narrow many options to a few</span></li><li><span class="dg-cyc-n">3</span><span class="dg-cyc-step">Interview real users</span><span class="dg-cyc-how">Ask what they did last time</span></li><li><span class="dg-cyc-n">4</span><span class="dg-cyc-step">Build what survives</span><span class="dg-cyc-how">Check it against your prediction</span></li></ol><span class="dg-cycle-mark" aria-hidden="true">↻</span></div><div class="dg-mode-side"><div class="dg-prompt"><span class="dg-label">Ask your AI</span><span class="dg-prompt-line">Argue against this feature. Who loses if I ship it?</span></div><div class="dg-facts"><div class="dg-fact"><span class="dg-label">Who decides</span>The evidence</div><div class="dg-fact"><span class="dg-label">A wrong guess costs</span>Users</div></div></div></div></div><div class="dg-note">You still use instinct in stage 2, to pick what to test. Then you let the evidence decide.</div></figure>

## Why build before you plan?

Long requirement sessions made sense when a feature cost a team weeks of work, because a wrong call was expensive. Now one person can build a working version in days with an AI coding tool. Building it is the cheapest way to find out whether anyone wants it.

Eric Ries made this argument for startups in his [2009 guide to the minimum viable product](http://www.startuplessonslearned.com/2009/08/minimum-viable-product-guide.html). He defined it as the version of a product that lets a team collect the most validated learning about customers with the least effort. Vibe coding cuts the effort side of that sum.

Saras Sarasvathy, a professor at the University of Virginia, studied 27 expert entrepreneurs who had built companies worth between $250 million and $6.5 billion. She found that 65% of them used what she called [effectual logic](https://www.effectuation.org/). They began with who they were and what they knew. They risked only what they could afford to lose. The Effectuation site sets this against the causal logic managers use in predictable situations, where you plan first and execute second.

Ryan Singer's [Shape Up](https://basecamp.com/shapeup/1.2-chapter-03), the method Basecamp uses, adds the discipline a solo builder needs. You set an appetite, a fixed time budget, before work starts. Then you cut scope to fit it. Singer treats an appetite as the opposite of an estimate, which starts from a design rather than a number of weeks.

Manual Focus builds its own products this way, including [WattPlan](/blog/wattplan-messaging-hierarchy/), our cycling training app.

## How the build-to-learn stage works

Run stage one as a loop of four steps, repeated until people rely on what you've built.

1. **Find one gap.** Pick one job people do badly today, narrow enough for a single feature to fix. In startup terms this is a wedge. It's the market fit question from our [basics guide to marketing](/blog/what-is-marketing-basics/), answered by building rather than asking.
2. **Build one feature.** Before you start, ask your AI how hard the feature is to build and what it adds to the core. Then set an appetite of, say, two weeks. Cut scope to fit it rather than extending the deadline.
3. **Watch who comes back.** Write the test before you build, for example "this works if ten people use it twice in a fortnight". People who return unprompted give the clearest signal at this stage.
4. **Keep what feeds the core.** A new feature earns its place when it removes something that stops people getting value from the core feature. One that's only nearby and easy to build crowds the core out.

## When should you switch stages?

Switch once people rely on the product. These are the signs.

- People come back to the core feature without a prompt.
- A change could break something they depend on.
- The next step has several plausible options instead of one obvious one.
- Someone else, such as a client or an investor, needs to see your reasoning.

Our view at Manual Focus is that the switch should happen the first time a change could break something people depend on, because after that a wrong guess costs users rather than days.

| | Build to learn | Test before you build |
|---|---|---|
| Main question | Is there anything here? | Which of several good options is right? |
| Cost of a wrong guess | A few days of building | Users who relied on the old version |
| How you decide | Build it and watch | Test it, then build it |
| Role of instinct | Makes the call | Picks what to test |

The two stages match Dave Snowden's Cynefin framework, which he described with Mary Boone in [Harvard Business Review](https://hbr.org/2007/11/a-leaders-framework-for-decision-making) in 2007. In its complex domain, cause and effect only show in hindsight, so you probe, sense, then respond. A product nobody uses yet sits there. Building a feature is the probe. In the [complicated domain](https://en.wikipedia.org/wiki/Cynefin_framework), someone with the right evidence can work out cause and effect in advance, so you sense, analyse, then respond. Most product decisions move there once you have users.

## How the evidence stage works

Marty Cagan of the Silicon Valley Product Group [lists four risks](https://www.svpg.com/four-big-risks/) in any product. Two matter most here. Feasibility risk is whether you can build it with your time and skills. Value risk is whether people will buy or use it. Vibe coding shrinks the first for small products. It does nothing for the second, which Cagan tells teams to tackle early. So in this stage you test demand before you build.

Run stage two as a loop too.

1. **Frame the question.** Before you look for evidence, write down the result that would change your mind.
2. **Screen the options on a synthetic panel.** A synthetic panel is a set of AI agents, each built to behave like a person in your market, such as our [Rider Panel](/blog/rider-panel-market-research-ai-cyclists/) for cycling launches. It can test many versions of an idea in days. A [2024 study in Political Analysis](https://www.cambridge.org/core/product/B92267DC26195C7F36E63EA04A47D2FE) by James Bisbee and colleagues found that synthetic answers from ChatGPT matched the averages of a real survey closely but varied less than real answers did. Use a panel to narrow and rank the options, then check the size of any difference with real people.
3. **Interview real users.** Rob Fitzpatrick wrote [The Mom Test](https://www.momtestbook.com/) for founders who need the truth about an idea when everyone is lying to them. His fix is to ask about specifics in the past instead of opinions about the future. "When did this last happen to you?" gets a truer answer than "Would you use this?"
4. **Build what survives.** Build the option that came through both tests. Then compare what happens with the prediction you wrote in step one.

You still use instinct here to pick the questions worth testing. Then you let the evidence make the call. For a team rather than a solo builder, the [quarterly planning ritual](/lens/ops/quarterly-planning-ritual/) turns what each loop taught you into next quarter's bets.

## What should you ask your AI?

In the first stage your AI checks feasibility. In the second it should argue with you.

| Stage | Ask your AI | What it gives you |
|---|---|---|
| Build to learn | How hard is this to build? What does it add to the core feature? | A time budget before you start |
| Build to learn | What result in two weeks would tell me this feature works? | A test you can't quietly move later |
| Test before you build | Argue against this feature. Who loses if I ship it? | The case you didn't bring to the conversation |
| Test before you build | Write five interview questions about the last time someone had this problem. | Questions about past behaviour, as The Mom Test advises |

To score what comes back, the [evaluation frameworks](/lens/ops/evaluation-frameworks/) playbook sets out rubrics and checks for AI output.

## Common mistakes at each stage

Founders get the timing wrong in both directions. Some keep adding features on instinct long after people rely on the product, so each guess puts something users depend on at risk. Others start interviewing before there's anything to react to, when people can only speculate about what they'd want.

Another mistake is treating the AI as the customer. A model can tell you how long a feature will take. It can't tell you whether people want it, because it has never had the problem.

## Further reading

- [The Rider Panel, testing a product launch in a simulated world of 500 AI agents](/blog/rider-panel-market-research-ai-cyclists/), for how a synthetic panel is built and what it can show
- [The rise and rise of the GTM engineer](/blog/rise-of-the-gtm-engineer/), on the marketers who now build their own systems
- [The WattPlan messaging house](/blog/wattplan-messaging-hierarchy/), for tying every product claim to a feature that has shipped
- [Evaluation frameworks for marketing AI outputs](/lens/ops/evaluation-frameworks/), for scoring what an AI gives back

If you want to test a product or a launch before you build it, [get in touch](/contact/).
