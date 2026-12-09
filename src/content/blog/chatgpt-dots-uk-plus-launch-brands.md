---
title: "What ChatGPT dots reaching UK Plus users means for brands"
date: 2026-12-03
tags: ["ai-briefing", "ai", "go-to-market"]
description: "OpenAI brought dots to ChatGPT Plus and the UK on 2 December 2026. UK customers now have an agent that logs in to your site but cannot pay through Wallet."
podcast:
  audio: "https://manual-focus-podcast.manual-focus.workers.dev/episodes/chatgpt-dots-uk-plus-launch-brands.mp3"
  duration: 391
  bytes: 4687352
  published: 2026-12-09
faq:
  - question: "Are ChatGPT dots available in the UK?"
    answer: "Yes. OpenAI said on 2 December 2026 that it was bringing dots to ChatGPT Plus worldwide and expanding availability to the UK, the European Economic Area and Switzerland. Dots run on the Plus, Pro, Business Standard and Business Premium plans and are on by default for Enterprise. The ICO said the same day that dots are now available to premium subscribers in the UK."
  - question: "Can a ChatGPT dot buy things from UK retailers?"
    answer: "Not through ChatGPT Wallet yet. OpenAI says Wallet is available to ChatGPT Plus and Pro users in the US, and that the user approves every purchase. A UK dot can still browse a retailer's site on its cloud computer, and with the user's approval it can sign in with a login saved in 1Password or ChatGPT's Password Manager."
  - question: "How can a website recognise traffic from ChatGPT dots?"
    answer: "OpenAI's Agent access guide says ChatGPT's cloud browser signs its requests with Web Bot Auth and sends a Signature-Agent header whose value is https://chatgpt.com in quotation marks. The header alone proves nothing until the signature is verified. Akamai, Cloudflare, HUMAN and Vercel do that automatically, and Cloudflare lists the traffic as dots, OpenAI under Personal Agents. Other providers need manual verification."
  - question: "What did the ICO say about OpenAI dots?"
    answer: "In a statement on 2 December 2026, ICO chief executive Paul Arnold said the ICO told OpenAI about its data protection duties before the UK launch and that OpenAI has committed to a voluntary monitoring and reporting scheme. He added that all companies developing or deploying AI agents are responsible for their own compliance, which includes businesses that switch dots on for staff."
sources:
  - title: "Bringing dots to more people in ChatGPT"
    url: "https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/"
    publisher: "OpenAI"
  - title: "Statement on UK launch of OpenAI Dots"
    url: "https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2026/12/statement-on-uk-launch-of-openai-dots/"
    publisher: "Information Commissioner's Office"
  - title: "Agent access"
    url: "https://developers.openai.com/commerce/agent-access"
    publisher: "OpenAI Developers"
  - title: "Introducing Muse in the UK, a personal AI agent you control"
    url: "https://about.fb.com/news/2026/11/introducing-muse-in-the-uk-a-personal-ai-agent-you-control/"
    publisher: "Meta"
---

UK customers who pay for ChatGPT Plus can now hand errands to an always-on agent. OpenAI brought dots to Plus worldwide on 2 December 2026 and extended them to the UK, the EEA and Switzerland. Your site will see dots signing in to customer accounts and chasing price matches, though not paying through Wallet yet.

## Key takeaways

- OpenAI announced on 2 December 2026 that dots are available on ChatGPT Plus, Pro, Business Standard and Business Premium, on by default in Enterprise, and now in the UK, the EEA and Switzerland.
- With the user's approval, a dot can sign in to a website using a login saved in 1Password or ChatGPT's Password Manager.
- ChatGPT Wallet, which lets a dot complete a purchase, is available only to Plus and Pro users in the US.
- The ICO said on 2 December 2026 that OpenAI has committed to a voluntary monitoring and reporting scheme, and that every company developing or deploying AI agents is responsible for its own compliance.
- Enterprise teams can try dots at no extra charge until 13 January 2027, with billing from 14 January.

## What OpenAI switched on for the UK

When OpenAI launched dots at DevDay on 29 September, they ran only on Pro and Business Premium in "eligible markets", and [our post at the time](/blog/openai-dots-chatgpt-plugins-marketing-teams/) could not confirm the UK was one of them. OpenAI's [2 December announcement](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/) settles it. Dots now run on Plus as well, and OpenAI names the UK alongside the EEA and Switzerland.

The update adds more than reach. Signing in to websites from a dot's cloud computer is, in OpenAI's words, "much smoother and more reliable", and a dot can fill in a saved login once the user approves it. People can reach their dot in ChatGPT, in Slack, by phone in ChatGPT or Apple CarPlay, and by iMessage or RCS for eligible Pro users.

The [ICO's statement](https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2026/12/statement-on-uk-launch-of-openai-dots/) came the same day. Paul Arnold, its chief executive, said "privacy must be built into consumer-facing agentic products from the outset", and that the regulator had briefed OpenAI on its duties before launch.

## Can a dot buy from a UK shop?

It can get close. OpenAI's example prompts include a dot noticing that a TV the user bought a few weeks ago is now $300 cheaper, and checking whether the user is eligible for a refund or price match before asking permission to start the request. The final payment step runs through ChatGPT Wallet, which OpenAI says is available to Plus and Pro users in the US. So for now a UK dot researches, compares, signs in and fills a basket, then hands back to the person, unless the retailer has a plugin that takes the order another way.

OpenAI says it is "working with more website providers" so dots can use their cloud computer on sites without a plugin. That is the route most UK brands will meet first, a browser session from OpenAI's servers acting for one of your customers.

## How dots compare with Meta's Muse

Meta launched Muse for UK adults nine days earlier, on 23 November. We covered [what Muse did to Black Friday traffic](/blog/meta-muse-black-friday-agent-traffic-retailers/) on 1 December. The two agents now reach the same customers by different routes.

| | OpenAI dots | Meta Muse |
|---|---|---|
| UK availability | Paid ChatGPT plans, announced 2 December 2026 | Free for UK adults, announced 23 November 2026 |
| Where people use it | ChatGPT, Slack, phone, CarPlay, iMessage or RCS for some Pro users | iOS, Android, muse.ai and WhatsApp |
| Paying in the UK | Wallet is US only, so the person checks out | Onelink by Stripe, or Shop Pay at supported Shopify stores |
| Signing in | Saved logins from 1Password or ChatGPT's Password Manager, with approval | Connectors with 15 named UK partners |
| ICO position | Voluntary monitoring and reporting scheme | Voluntary monitoring and reporting scheme |

## Where it lands in a marketing team

Ecommerce and CRM teams feel it first, because a dot that signs in sees the logged-in site. Order history, saved baskets, loyalty balances and the returns form become pages an agent reads on a customer's behalf. If any of them sit behind a CAPTCHA, a texted one-time code or a cookie wall, the dot stalls.

Price-match and refund requests are the second change. OpenAI chose a price-drop refund as a headline example, so expect your customer service inbox and returns portal to receive more requests that an agent drafted, timed to your own price cuts.

For SEO and content leads, the 10,000-plugin directory and OpenAI's push to reach sites without plugins mean a dot will often decide from what it can read on the page. Stock, delivery cut-offs, price-match terms and returns windows written as plain text help a dot more than a carousel does. Our [Business Agents post](/blog/chatgpt-business-agents-outside-us-uk-brands/) covers the other half, the brand's own voice inside ChatGPT.

Our view at Manual Focus is that UK brands should treat a signed-in dot as a real customer from today, test the logged-in journey before Christmas returns start, and leave Wallet integration work until OpenAI names a UK date.

## Is your own team a deployer now?

Probably, if you pay for ChatGPT Business. OpenAI says dots work across all Business seat types, and partner logos on its announcement include HubSpot, Atlassian and SharePoint, so a marketer could connect a dot to campaign and customer data. The ICO statement says responsibility for compliance sits with every company "developing or deploying" an AI agent. A dot that reads a CRM full of customer records is a deployment by your business, not only by OpenAI, so treat it under the same data protection rules as any other processor your team switches on.

Enterprise teams can pilot dots free until 13 January 2027, so the real cost of a pilot is the time spent writing its rules. The [brand guardrails as code playbook](/lens/ops/brand-guardrails-as-code/) gives a structure for writing what an agent may and may not do in your name.

## Four jobs for December

1. **Sign in to your own site with a dot.** Use a staff Plus account and a test customer login saved in ChatGPT's Password Manager, then ask the dot to find an order, check a loyalty balance and start a return. Log every stall. The [site audit and refresh playbook](/lens/ops/site-audit-and-refresh/) gives a format for the fixes.
2. **Ask your bot vendor how it treats dots.** OpenAI's [Agent access guide](https://developers.openai.com/commerce/agent-access) says Akamai, Cloudflare, HUMAN and Vercel verify its signed requests automatically. If you use another provider, ask how it will spot the Signature-Agent header and whether account pages challenge it.
3. **Rewrite your price-match and refund terms for a reader that is a machine.** Put the conditions, time limits and the form link on one plain page, and brief customer service to expect agent-drafted requests through the sales.
4. **Set a dot policy before anyone in the team switches one on.** Decide which plugins a dot may connect to, whether write actions are allowed and who signs off, and record it with your other processor decisions.

## Open questions for UK brands

OpenAI hasn't given a UK date for Wallet, and it hasn't said which UK retailers, if any, are working on plugins for dots. Its partner logos include Carrefour and Gumtree as well as US retailers like Walmart and Best Buy, and the page does not say which work in the UK. OpenAI publishes no user numbers for dots, so nobody outside OpenAI knows how many UK Plus subscribers will switch one on.

The ICO statement doesn't say what OpenAI will report under the monitoring scheme, how often, or whether any of it will be published. The ICO's call for evidence on agentic AI closed on 20 November 2026, and it hasn't given a date for its guidance.

## Further reading

- [What OpenAI's dots and ChatGPT plugins mean for marketing teams](/blog/openai-dots-chatgpt-plugins-marketing-teams/), on the September launch and plugin ranking
- [Meta's Muse and Black Friday agent traffic](/blog/meta-muse-black-friday-agent-traffic-retailers/), on the first UK shopping agent and firewall rules
- [What ChatGPT Wallet means for ecommerce checkout teams](/blog/chatgpt-wallet-agent-checkout-ecommerce/), for when Wallet reaches the UK
- [What Microsoft Clarity's AI agent reports mean for marketers](/blog/microsoft-clarity-agent-analytics-marketers/), on finding agent sessions in your data
- [Brand guardrails as code](/lens/ops/brand-guardrails-as-code/), for writing your team's agent rules

If you want help testing your site and your team's rules against AI agents, our [services page](/services/) explains how we work.
