---
post: openai-dots-chatgpt-plugins-marketing-teams
title: "What OpenAI's dots and ChatGPT plugins mean for marketing teams"
chapters:
  - title: "Cold open"
    at: "At the end of September, OpenAI's DevDay"
  - title: "What changed for plugins"
    at: "Plugins first"
  - title: "How ChatGPT picks a plugin"
    at: "So how does ChatGPT choose which plugin"
  - title: "What dots are"
    at: "Now, dots"
  - title: "Rules before agents"
    at: "Which is the bit for a CMO to watch"
  - title: "Get AI on this"
    at: "So, get AI on this"
  - title: "What OpenAI hasn't said"
    at: "Hannah, what hasn't OpenAI said"
  - title: "The takeaway"
    at: "So the takeaway"
---

James and Hannah look back at two of OpenAI's DevDay announcements from 29
September 2026: plugin extensions, which give a brand's plugin a home in the
ChatGPT sidebar, and dots, always-on agents with their own cloud computer that
reach more than 4,000 apps. They cover why plugin metadata is keyword research
under a new name, which brands should scope a plugin and which should stick to
product feeds, where dots are and aren't available for UK teams, why the brand
team should write agent rules before anyone switches one on, and three jobs to
hand to AI.

## Get AI on this

Paste these into whichever AI assistant you use: ChatGPT, Claude, Gemini or
Copilot. Swap the bracketed parts for your own details. All three need file
uploads or pasted text.

### 1. Write a golden prompt set for your plugin

```text
I run marketing for [brand], [one line on what you sell] at [website], selling
mainly in [market]. We're scoping a ChatGPT plugin. OpenAI's guidance says
ChatGPT decides when to call a plugin from the names and descriptions its
developer writes, and tells teams to test that metadata against three kinds
of prompt: direct (the user names our product), indirect (the user describes
the outcome without naming us) and negative (another tool should answer).

The jobs our product can do inside a conversation are: [list up to five,
for example get a quote, book an appointment].

Attached is a search query export for the last 3 months from [Search Console
or our site search].

For each job, write ten direct, ten indirect and ten negative prompts. Base
the wording on real phrasing from the export wherever you can, and mark each
prompt "from data" or "drafted".

Give me a table with the columns: Job | Prompt type | Prompt | Source (from
data / drafted) | Expected tool (ours or another, and which).

Don't invent product features. If the export has too little data for a job,
say so.
```

### 2. Compare rival plugins in our category

```text
I run marketing for [brand]. We want to see how rival plugins in our category
describe themselves in the ChatGPT plugin directory, so we can write our own
plugin's name and description.

Below are the directory entries I copied for our category, each with the
plugin name and description: [paste them].

Our draft plugin name and description are: [paste them].

1. Give me a table with the columns: Plugin | Company | Jobs it claims to
   do | Words and phrases it leans on | What it leaves out.
2. List the jobs or phrasings no rival covers that our product could.
3. Suggest two alternative versions of our name and description, each under
   the length of the longest rival description, and say which customer
   prompts each one is written for.

Work only from the text I've pasted. If an entry is too short to judge, say
so rather than guessing what the plugin does.
```

### 3. Draft agent rules before a pilot

```text
I run marketing for [brand]. We're considering always-on AI agents, such as
OpenAI's dots, that can act in our tools on their own. Before anyone switches
one on, the brand team needs rules saying which actions an agent may take
alone and which need sign-off.

Attached are:
- our brand guidelines
- a list of the tools our marketing team uses and the actions we take in
  each (for example publish a social post, edit a live web page, change an
  email audience, approve spend): [attach]

1. For every action, draft a rule: Allowed alone | Needs sign-off (say by
   which role) | Not allowed.
2. Start with anything that publishes content or spends money, and put
   those at the top.
3. Give me a table with the columns: Tool | Action | Rule | Sign-off role |
   Reason, linked to the part of the brand guidelines it protects.
4. List any action where our guidelines give no basis for a rule.

Our brand lead will approve the final list. Write the rules so they apply to
any agent, whichever company makes it.
```
