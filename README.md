# Awesome Vale [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

<a href="https://awesome-vale.com"><img src="public/favicon.svg" alt="Awesome Vale" width="96" height="96" align="right"></a>

> Command-line linter that checks prose against style rules, with support for Markdown, AsciiDoc, reStructuredText, HTML and code comments.

Vale reads your docs and reports the words, phrases and patterns that break the rules you choose. Rules come in packages, from company style guides to checks for wordiness and inclusive language. This list collects the packages, editor plugins, CI integrations, tools and guides for it.

## Contents

- [Official resources](#official-resources)
- [Packages](#packages)
  - [Style guides](#style-guides)
  - [Writing quality](#writing-quality)
  - [Content types](#content-types)
  - [Markup](#markup)
- [Editors and apps](#editors-and-apps)
- [CI and automation](#ci-and-automation)
- [Installation](#installation)
- [Tools](#tools)
- [AI assistants](#ai-assistants)
- [Learning](#learning)
  - [Case studies](#case-studies)
  - [Guides](#guides)
  - [Books](#books)
  - [Talks and videos](#talks-and-videos)
  - [Example setups](#example-setups)

## Official resources

- [Vale](https://vale.sh) - Project site, with install steps, features and links to the official tools.
- [Documentation](https://docs.vale.sh) - Guides and reference for configuration, rules, scopes, markup and the command line.
- [vale-cli/vale](https://github.com/vale-cli/vale) - Source code, issues and release notes.
- [vale-cli/packages](https://github.com/vale-cli/packages) - Registry of the packages that `vale sync` installs by name, which takes new packages by pull request.
- [Package Explorer](https://vale.sh/explorer) - Browse the packages in the registry, their rules, and assets such as output templates.
- [Std](https://github.com/vale-cli/Std) - Standard library of rules to extend when you write your own style.
- [vale-boilerplate](https://github.com/vale-cli/vale-boilerplate) - Example repository with a styles folder, a `.vale.ini` and a README to lint.
- [Adopters](https://vale.sh/adopters) - Teams that use Vale, with links to their public configurations.
- [Library](https://vale.sh/library) - Index of community articles, talks, videos and papers about Vale.
- [Blog](https://vale.sh/blog) - Release news, feature deep dives and case studies.
- [Discord](https://discord.gg/NTX6Xggryj) - Community server for questions about configuration, rules and packages.

## Packages

To install a package from the registry, add its name to `Packages` in your `.vale.ini` and run `vale sync`. For other packages, follow the steps in their README.

### Style guides

Packages that check your docs against a published style guide.

- [Apify](https://github.com/apify/vale-rules) - Rules for the Apify style guide, with separate styles for brand, docs and UI text.
- [Canonical](https://github.com/canonical/documentation-style-guide) - Rules for the Canonical documentation style guide, used across the Ubuntu docs.
- [Datadog](https://github.com/DataDog/datadog-vale) - Rules for the Datadog documentation style guide.
- [DigitalOcean](https://github.com/digitalocean/vale-package) - Rules for the DigitalOcean style guide.
- [Docker](https://github.com/docker/docs-toolkit) - Writing rules, product names and industry terms from the Docker docs team.
- [Elastic](https://github.com/elastic/vale-rules) - Rules for the Elastic documentation style guide.
- [Google](https://github.com/vale-cli/Google) - Rules for the Google developer documentation style guide.
- [Grafana](https://github.com/grafana/writers-toolkit/tree/main/vale) - Rules for the Grafana Labs Writers' Toolkit, built on the Google style.
- [Kubernetes](https://github.com/jdkato/kubernetes) - Rules for the Kubernetes documentation style guide, including API object names and code style.
- [Microsoft](https://github.com/vale-cli/Microsoft) - Rules for the Microsoft Writing Style Guide.
- [NHS](https://github.com/jdkato/nhs) - Rules for the content style guide in the NHS digital service manual.
- [Nordic Semiconductor](https://github.com/FrancescoSer/NordicVale) - Rules for the Nordic Semiconductor TechDocs style guide, for Markdown and reStructuredText files.
- [RedHat](https://redhat-documentation.github.io/vale-at-red-hat/index.html#redhat-style-for-vale) - Rules from the Red Hat supplementary style guide and the IBM Style guide, for open source docs.
- [RISC-V](https://github.com/riscv-admin/riscv-vale) - Rules from the RISC-V International language and style guidelines for specifications.
- [Salesforce](https://github.com/sfadriaan/Salesforce) - Rules for the Salesforce writing style guide.
- [Spectro Cloud](https://github.com/spectrocloud/spectro-vale-pkg) - Rules and vocabulary for the Spectro Cloud documentation style guide.
- [Splunk](https://github.com/splunk/vale-splunk-style-guide) - Rules for the Splunk style guide.
- [SUSE](https://github.com/openSUSE/suse-vale-styleguide) - Rules for the SUSE documentation style guide, for DocBook and AsciiDoc.
- [Wikimedia](https://gitlab.wikimedia.org/repos/technical-documentation/documentation-linting/linter-quickstart) - Experimental rules for the Wikimedia documentation style guide, with a `.vale.ini` and a GitLab CI job.

### Writing quality

Packages that check clarity, tone, grammar and inclusive language, whichever style guide you follow.

- [A11y](https://github.com/jdkato/a11y) - Accessibility checks for alt text, link text, headings, tables and cues that rely on color.
- [ai-tells](https://github.com/tbhb/vale-ai-tells) - Flags signs of AI-written prose, with messages that name the fix.
- [AiTells](https://github.com/krishnasunkam/vale-ai-tells) - Flags tells of AI-written prose, such as em dashes, epigrams and triads of abstract nouns.
- [alex](https://github.com/vale-cli/alex) - Flags insensitive and inconsiderate wording, such as gendered or ableist terms.
- [AvoidAIWriting](https://github.com/conorbronsdon/avoid-ai-writing/tree/main/vale) - Flags common patterns of AI writing, from the tables of the avoid-ai-writing skill.
- [Espanol](https://github.com/juanfranbrv/vale-espanol) - Checks Spanish software docs for mixed tú and usted, glossary terms and calques from English.
- [GlobalEnglish](https://github.com/jdkato/global-english) - Flags idioms, phrasal verbs and ambiguous words that are hard to translate.
- [Harper](https://github.com/vale-cli/Harper) - Grammar checks ported from the Harper grammar checker.
- [neighbor](https://github.com/a11yfred/neighbor) - Flags ableist terms, disability metaphors and idioms.
- [Openly](https://github.com/ChrisChinchilla/Openly) - Grammar and style rules that aim to match some of the checks in Grammarly.
- [PlainLanguage](https://github.com/vale-cli/PlainLanguage) - Checks from the US Federal Plain Language Guidelines, such as simple words and short sentences.
- [proselint](https://github.com/vale-cli/proselint) - Usage, style and cliché checks ported from the proselint Python linter.
- [Readability](https://github.com/vale-cli/readability) - Reports Flesch-Kincaid, Gunning fog, SMOG and other reading-level scores.
- [TechTerms](https://github.com/jdkato/techterms) - Dictionary of about 115,000 technical terms for the spelling check built into Vale.
- [vale-llm-slop](https://github.com/Syntaf/vale-llm-slop) - Flags habits of LLM writing, with an optional style for Simplified Technical English.
- [Voices](https://github.com/jdkato/voices) - Rules against hedging and puffery, plus voices such as Direct, Simple and Human.
- [write-good](https://github.com/vale-cli/write-good) - Flags passive voice, weasel words, adverbs and wordy phrases.
- [WriteSimply](https://github.com/edmundmiller/WriteSimply) - Flags wordy phrases, empty framing and sentences longer than 35 words.

### Content types

Packages for one kind of text, such as commit messages, changelogs, UI text or API docs.

- [APIDocs](https://github.com/jdkato/apidocs) - Checks the prose in OpenAPI documents, such as summaries and descriptions.
- [Changelog](https://github.com/jdkato/changelog) - Checks Keep a Changelog files for release headings, ISO dates and change types.
- [Comments](https://github.com/jdkato/comments) - Checks code comments against Go doc, Javadoc and KDoc conventions.
- [Commits](https://github.com/jdkato/commits) - Checks commit messages against common conventions and the rules of commitlint and gitlint.
- [Diataxis](https://github.com/jdkato/diataxis) - Checks that tutorials, how-to guides, reference and explanation pages each do their job.
- [Fiction](https://github.com/jdkato/fiction) - Flags filter words, told emotions, stock phrases and dialogue punctuation in stories.
- [Joblint](https://github.com/vale-cli/Joblint) - Checks job posts for sexist wording, unrealistic expectations and recruiter clichés.
- [Journals](https://github.com/jdkato/journals) - Checks scientific papers for units, statistics, structure and reporting checklists.
- [Microcopy](https://github.com/jdkato/microcopy) - Checks UI text such as labels, buttons, error messages and confirmations.
- [OpenSource](https://github.com/jdkato/opensource) - Checks README and CONTRIBUTING files for expected sections and welcoming language.
- [Prompts](https://github.com/jdkato/prompts) - Checks AGENTS.md, CLAUDE.md and similar files for vague or conflicting instructions.

### Markup

Packages that check markup syntax or help Vale read a format, such as AsciiDoc, MDX and Hugo.

- [AsciiDoc](https://redhat-documentation.github.io/vale-at-red-hat/index.html#asciidoc-style-for-vale) - Flags common AsciiDoc syntax errors, from the Red Hat docs team.
- [AsciiDocDITA](https://github.com/jhradilek/asciidoctor-dita-vale) - Flags AsciiDoc markup that does not convert cleanly to DITA.
- [Hugo](https://github.com/vale-cli/Hugo) - Makes Vale skip Hugo shortcodes in Markdown files.
- [Markup](https://github.com/vale-cli/Markup) - Syntax rules for each format that Vale reads, from linters such as markdownlint and doc8.
- [MDX](https://github.com/vale-cli/MDX) - Ignores `{#id}` heading anchors, which stop Vale from parsing MDX files.
- [OpenShiftAsciiDoc](https://redhat-documentation.github.io/vale-at-red-hat/index.html#asciidoc-openshift-style-for-vale) - Flags common AsciiDoc errors in OpenShift docs, such as terminal blocks without a shell prompt.

## Editors and apps

Plugins and language servers that show Vale alerts while you write.

- [ALE](https://github.com/dense-analysis/ale/blob/master/ale_linters/markdown/vale.vim) - Vim and Neovim plugin that runs Vale on Markdown, AsciiDoc, reStructuredText and TeX files.
- [flymake-vale](https://github.com/tpeacock19/flymake-vale) - Flymake backend that runs Vale in Emacs on text, Markdown, Org and LaTeX buffers.
- [Helix](https://github.com/helix-editor/helix/wiki/Language-Server-Configurations#vale-ls) - Wiki section that shows how to turn on vale-ls in the Helix editor.
- [lsp-bridge](https://github.com/manateelazycat/lsp-bridge/blob/master/langserver/vale-ls.json) - Emacs LSP client that uses vale-ls as its default server for Markdown.
- [LSP-vale-ls](https://packagecontrol.io/packages/LSP-vale-ls) - Sublime Text package that installs vale-ls and runs it through the LSP package.
- [nvim-lint](https://github.com/mfussenegger/nvim-lint/blob/master/lua/lint/linters/vale.lua) - Neovim plugin that runs Vale and shows its alerts as diagnostics.
- [nvim-lspconfig](https://github.com/neovim/nvim-lspconfig/blob/master/doc/configs.md#vale_ls) - Neovim configuration for vale-ls, turned on with `vim.lsp.enable('vale_ls')`.
- [obsidian-vale](https://github.com/ChrisChinchilla/obsidian-vale) - Obsidian plugin that underlines Vale alerts in your notes as you type.
- [Vale CLI](https://plugins.jetbrains.com/plugin/19613-vale-cli) - Plugin that runs Vale in IntelliJ IDEA, PyCharm, WebStorm and other JetBrains IDEs.
- [Vale for Drupal](https://www.drupal.org/project/vale) - Drupal module that checks text fields with Vale while authors type and when they save.
- [Vale Language Server for Qt Creator](https://wiki.qt.io/Setting_Up_Vale) - Qt Creator extension from The Qt Company that connects the editor to vale-ls.
- [Vale Linter](https://marketplace.visualstudio.com/items?itemName=ChrisChinchilla.vale-vscode) - Extension for VS Code, Cursor and other forks that shows Vale alerts and quick fixes.
- [vale-ls](https://github.com/vale-cli/vale-ls) - Language server that shows Vale alerts in any editor with LSP support.
- [vale-web](https://github.com/vale-cli/vale-web) - Browser extension that checks text fields on any site with the WebAssembly build of Vale.
- [zed-vale](https://github.com/koozz/zed-vale) - Zed extension that downloads vale-ls and connects it to the editor.

## CI and automation

Ways to run Vale on every commit or pull request.

- [CircleCI Vale orb](https://circleci.com/developer/orbs/orb/circleci/vale) - Orb that installs Vale and lints the files that changed on a branch.
- [Formats](https://github.com/vale-cli/Formats) - Output templates for GitHub annotations, GitLab Code Quality, JUnit, reviewdog and SARIF.
- [GitLab CI Utils Vale image](https://gitlab.com/gitlab-ci-utils/container-images/vale) - Container image with Vale, common packages and a GitLab Code Quality template.
- [MegaLinter](https://megalinter.io/latest/descriptors/spell_vale/) - Runs Vale with other linters in CI when the repository has a `.vale.ini`.
- [Mintlify](https://www.mintlify.com/docs/deploy/ci) - Docs platform with a CI check, on its Pro and Enterprise plans, that runs Vale on the files a pull request changes.
- [pre-commit hooks](https://docs.vale.sh/integrations/pre-commit) - Hooks for the pre-commit framework that sync packages and lint files and commit messages.
- [qlty](https://github.com/qltysh/qlty/tree/main/qlty-plugins/plugins/linters/vale) - Code quality command-line tool with a Vale plugin that turns on when it finds a `.vale.ini`.
- [Trunk Code Quality](https://docs.trunk.io/code-quality/linters/supported/vale) - Meta-linter that downloads Vale and runs it with other linters.
- [vale-action](https://github.com/vale-cli/vale-action) - GitHub Action that posts Vale alerts on pull requests through reviewdog.

## Installation

The [installation guide](https://docs.vale.sh/topics/installation) lists every option. Vale is one binary, so any of these gives you the same tool.

- [@vale-cli/vale](https://www.npmjs.com/package/@vale-cli/vale) - Package on npm with the Vale binary for your platform and a JavaScript API for linting and fixes.
- [Arch Linux](https://archlinux.org/packages/extra/x86_64/vale/) - Package in the extra repository, installed with `pacman -S vale`.
- [Chocolatey](https://community.chocolatey.org/packages/vale) - Windows package, installed with `choco install vale`.
- [conda-forge](https://anaconda.org/conda-forge/vale) - Conda packages for Vale and vale-ls.
- [Homebrew](https://formulae.brew.sh/formula/vale) - Formula for macOS and Linux, installed with `brew install vale`.
- [jdkato/vale](https://hub.docker.com/r/jdkato/vale) - Docker image with a tag for each release.
- [mason.nvim](https://github.com/mason-org/mason-registry/tree/main/packages/vale) - Neovim package manager that installs Vale and vale-ls.
- [mise](https://mise-versions.jdx.dev/tools/vale) - Tool version manager that pins one Vale version for each project.
- [Nixpkgs](https://search.nixos.org/packages?query=vale) - Nix packages for Vale and vale-ls, with `vale.withStyles` to bundle styles.
- [pkg.haus](https://pkg.haus) - APT archive with Vale packages for Debian stable, testing and unstable, on amd64 and arm64.
- [Repology](https://repology.org/project/vale/versions) - Table of the Linux and BSD distributions that package Vale, and their versions.
- [Scoop](https://github.com/ScoopInstaller/Main/blob/master/bucket/vale.json) - Windows manifest in the Main bucket, installed with `scoop install vale`.
- [Snap](https://snapcraft.io/vale) - Linux package that also includes vale-ls.
- [vale (PyPI)](https://pypi.org/project/vale/) - Python package that downloads the matching Vale binary the first time it runs.
- [winget](https://github.com/microsoft/winget-pkgs/tree/master/manifests/e/errata-ai/Vale) - Windows Package Manager manifest, installed with `winget install errata-ai.Vale`.

## Tools

Web apps and utilities for writing, testing and auditing Vale rules.

- [Config Generator](https://vale.sh/generator) - Web form that builds a starter `.vale.ini` from your file types and style choices.
- [rulebound](https://github.com/armstrongl/rulebound) - Builds a static website that documents every rule in a Vale package.
- [Style Guide Explorer](https://vale.sh/guides) - Compares open style guides by topic, term and rule count.
- [Vale CMS](https://cms.vale.sh) - Hosted editor for Vale projects that lints as you type, free for local folders and paid for Git repositories.
- [Vale Studio](https://studio.vale.sh) - Browser playground for writing a rule and testing it on sample text.
- [Vale Style Audit](https://vale.sh/tools/style-audit) - Finds outdated, too broad and slow rules in a style, without uploading it.
- [Vale WebAssembly](https://docs.vale.sh/topics/wasm) - Build of Vale for running it from JavaScript in browsers and Node.js.
- [valegen](https://github.com/theletterf/valegen) - Web app that drafts Vale rules from plain-English requests with an LLM.

## AI assistants

Ways for AI coding assistants to check the text they write with Vale.

- [Vale agent tools](https://github.com/vale-cli/agent-tools) - Claude Code plugin with hooks that run Vale on each edit, and skills that set it up.
- [Vale MCP server](https://docs.vale.sh/guides/mcp) - Experimental server, started with `vale mcp`, that lets AI assistants lint text and test rules.
- [Vale-MCP](https://github.com/ChrisChinchilla/Vale-MCP) - MCP server that lets AI coding assistants such as Claude Desktop and Cursor lint files with Vale.

## Learning

### Case studies

How docs teams set up Vale, and what they learned.

- [Automating technical documentation style at ING with Vale](https://medium.com/ing-blog/automating-technical-documentation-at-ing-using-vale-699b9ce528eb) - How ING built a style package and a vocabulary so that engineers can check their own docs.
- [How GOV.UK turned its style guide into a build step](https://vale.sh/blog/case-study-gov-uk) - How GOV.UK One Login packages its style guide and runs it from Gradle in ten repositories.
- [How Mastra tuned AI-writing rules for technical docs](https://vale.sh/blog/case-study-mastra) - How Mastra turned off, narrowed and documented AI-writing rules across 1,165 pages.
- [How pnpm checks its docs, release notes, and code comments with one style](https://vale.sh/blog/case-study-pnpm) - How pnpm applies parts of one style to each kind of text and lints only changesets in CI.
- [How Rubin Observatory made Vale advisory on purpose](https://vale.sh/blog/case-study-rubin-observatory) - Why Rubin Observatory keeps Vale from blocking merges, and how it tuned the Google style.
- [How we use Vale to enforce better writing in docs and beyond](https://www.spectrocloud.com/blog/how-we-use-vale-to-enforce-better-writing-in-docs-and-beyond) - How Spectro Cloud keeps a strict style for its docs and a lighter one for other teams.
- [How we use Vale to improve our documentation editing process](https://www.datadoghq.com/blog/engineering/how-we-use-vale-to-improve-our-documentation-editing-process/) - How the Datadog docs team turned its style guide into rules for CI and editors.
- [Using Vale to help engineers become better writers](https://engineering.contentsquare.com/2023/using-vale-to-help-engineers-become-better-writers/) - The configuration, custom rules, CI workflow and plan to reach zero alerts at Contentsquare.

### Guides

Tutorials on writing rules, testing them and rolling Vale out to a team.

- [How to create a Vale linter custom rule](https://medium.com/@meetdianacheung/how-to-create-a-vale-linter-custom-rule-031aa00e4100) - Diana Cheung writes one rule twice, by hand and with AI prompts, and tests it in Vale Studio.
- [How to introduce prose linters at your workplace](https://passo.uno/prose-linters-implement-workplace-howto/) - Advice from Fabrizio Ferri Benedetti on getting a team to adopt a prose linter in stages.
- [Rules that are programs](https://vale.sh/blog/scripts) - Builds a small style from script rules, with a shared module, token patterns, checks on the links of a page, and tests.
- [Testing your rules with vale test](https://vale.sh/blog/testing-rules) - Worked examples of rule tests, assertions and coverage, and how to run them in CI.
- [Vale and the OpenAPI Specification](https://vale.sh/blog/openapi) - Uses a view to lint only the prose fields of an OpenAPI file.
- [Vale documentation tests](https://docs.gitlab.com/development/documentation/testing/vale/) - How GitLab sorts its rules by severity, fails CI only on errors and tests new rules.
- [Vale: enforcing style guidelines for text](https://lwn.net/Articles/964075/) - Overview from LWN.net of packages, vocabularies, rules, editor support and CI.

### Books

- [Write Better with Vale](https://pragprog.com/titles/bhvale/write-better-with-vale/) - Book by Brian P. Hogan on using existing styles, writing your own and adding Vale to a workflow.

### Talks and videos

Conference talks about Vale, with recordings.

- [An open grammar and style checker](https://www.youtube.com/watch?v=ObaNkZVEoDQ) - Chris Chinchilla on pairing Vale rules with LLMs through an MCP server, at Everything Open 2026.
- [How To Automate Documentation Workflow For Developers](https://archive.fosdem.org/2023/schedule/event/how_to_automate_documentation_workflow_for_developers/) - Portia Burton shows how to run Vale in GitHub Actions, at FOSDEM 2023.
- [Style as code: Using open source tooling to codify technical documentation style](https://archive.fosdem.org/2024/schedule/event/fosdem-2024-2471-style-as-code-using-open-source-tooling-to-codify-technical-documentation-style/) - Jack Baldry on how Grafana Labs turned its style guide into Vale rules, at FOSDEM 2024.

### Example setups

Vale configurations from public docs projects, with the patterns each one shows.

- [Apify Docs](https://github.com/apify/apify-docs/blob/master/.vale.ini) - Installs an in-house package next to Microsoft and write-good, with a CI workflow.
- [Datadog Documentation](https://github.com/DataDog/documentation/blob/master/.vale.ini) - Separate settings for Markdown and HTML, and ignores for Hugo shortcodes.
- [Docker Docs](https://github.com/docker/docs/blob/main/.vale.ini) - Pins a versioned house package and turns rules off by path, such as for release notes.
- [GitLab Docs](https://gitlab.com/gitlab-org/gitlab/-/tree/master/doc/.vale) - Separate styles for base, docs and release notes, run in merge request pipelines.
- [Kong Developer Docs](https://github.com/Kong/developer.konghq.com/tree/main/.github/styles) - House rules for a Jekyll site, with block ignores for custom Liquid tags.
- [LangChain Docs](https://github.com/langchain-ai/docs/tree/main/.github/vale) - About 45 house rules, used with proselint and write-good.
- [MongoDB Docs](https://github.com/mongodb/docs/tree/main/.github/styles/MongoDB) - About 70 house rules in a docs monorepo, with a root configuration and CI workflows.
- [Pulumi Docs](https://github.com/pulumi/docs/tree/master/styles) - House rules on top of Google and write-good, with a comment on each rule that is turned off.
- [Spectro Cloud Librarium](https://github.com/spectrocloud/librarium/blob/master/.vale.ini) - Pins exact versions of Google, write-good, alex and an in-house package.
- [Temporal Docs](https://github.com/temporalio/documentation/tree/main/vale) - House rules and vocabulary on top of Std, with CI and a script that applies fixes.

## Contributing

Read the [contribution guidelines](contributing.md) first. Suggestions are welcome.
