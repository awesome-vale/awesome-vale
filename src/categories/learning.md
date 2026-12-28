---
title: "Learn Vale: case studies, guides, talks and real configs"
description: "{count} resources for learning Vale: case studies from docs teams, tutorials on writing and testing rules, a book, conference talks and real configurations."
heading: Learn Vale
topic: learning Vale
---

### Where do I start with Vale?

Read the official [Quickstart](https://docs.vale.sh/topics/quickstart), which takes about five minutes. For the bigger picture, the [LWN.net overview](https://lwn.net/Articles/964075/) explains packages, vocabularies, rules, editors and CI in one article. The [cheat sheet](/cheat-sheet/) on this site has the commands and settings on one page.

### Where can I see a real .vale.ini?

The [example setups](#example-setups) link to the configurations of public docs projects, such as GitLab, Docker, Datadog and MongoDB. To start from a clean template, copy [vale-boilerplate](https://github.com/vale-cli/vale-boilerplate).

### How do I introduce Vale to a team?

The case studies and guides on this page show three patterns:

- Report first, and block later. Rubin Observatory keeps Vale from blocking merges, and GitLab fails CI only on error-level rules.
- Tune the rules before you enforce them. Mastra turned off and narrowed rules across 1,165 pages, and Contentsquare made a plan to reach zero alerts.
- Roll out in stages. Fabrizio Ferri Benedetti explains how in [How to introduce prose linters at your workplace](https://passo.uno/prose-linters-implement-workplace-howto/).

### Is there a book about Vale?

Yes. [Write Better with Vale](https://pragprog.com/titles/bhvale/write-better-with-vale/) by Brian P. Hogan covers existing styles, your own rules and how to add Vale to a workflow.
