### What is Vale?

Vale is an open-source command-line tool that checks writing against style rules, the way a code linter checks code. You choose the rules. Vale reports each place where the text breaks one, with the line, the level and the name of the rule:

```text
 doc.md
 3:1   warning  Try to avoid using first-person plural like 'We'.  Google.We
 3:33  warning  Use 'to' instead of 'in order to'.                 Google.WordListCase
 5:38  error    Use 'for example' instead of 'e.g.'.               Google.Latin
 5:67  error    Did you really mean 'Teh'?                         Vale.Spelling
```

Vale is written in Go and runs on macOS, Linux and Windows. [Joseph Kato](https://jdkato.io) created it and maintains it.

### What is a prose linter?

A linter checks text against a set of rules and reports what breaks them. Code linters do this for source code. A prose linter does it for writing: it can flag a term that your style guide bans, a heading in the wrong case, or a sentence that is too long. Vale has no opinions of its own. The rules come from the [packages](#packages) that you install, or from rules that you write.

### Is Vale free?

Yes. Vale is open source under the MIT license. It runs on your computer and needs no account. The language server and the GitHub Action are open source too.

### Is Vale an open-source alternative to Grammarly?

Only in part. Vale checks style and consistency against rules that you control. It is not a general grammar checker, and its docs say that this makes it "fundamentally different" from Grammarly. Some packages narrow the gap: [Harper](https://github.com/vale-cli/Harper) adds grammar checks, [Openly](https://github.com/ChrisChinchilla/Openly) aims to match some of the Grammarly checks, and [write-good](https://github.com/vale-cli/write-good) flags weasel words and wordy phrases. Choose Vale when a team needs every writer to follow the same rules, in the editor and in CI.

### Does Vale use AI?

No. Vale matches text against rules, so you can read the rule behind each alert. It does work with AI tools. From version 3.31.0, `vale mcp` starts a server that lets an AI assistant check its own writing with your rules. See [AI assistants](#ai-assistants). The [writing quality](#writing-quality) section also has packages that flag the habits of AI writing.

### Which file formats can Vale check?

Markdown, MDX, AsciiDoc, reStructuredText, HTML, XML, DITA, LaTeX, Typst, Org, Jupyter notebooks, Quarto, R Markdown, MyST, Markdoc, plain text, and the comments in source code. Vale reads the markup, so it skips code blocks, and a rule can apply to one part of a page, such as the headings.

### How is Vale different from markdownlint?

markdownlint checks the Markdown itself, such as heading levels, list indentation and line length. Vale checks the words. You can run both. If you want one tool, the [Markup](https://github.com/vale-cli/Markup) package gives Vale syntax rules from markdownlint and similar linters.

### How do I start with Vale?

1. Install Vale. On macOS, run `brew install vale`. The [installation](#installation) section has the other ways.
2. Create a file named `.vale.ini` in the root of your project:

   ```ini
   StylesPath = styles
   MinAlertLevel = suggestion
   Packages = Google

   [*.md]
   BasedOnStyles = Vale, Google
   ```

3. Run `vale sync` to download the Google package.
4. Run `vale README.md`.

The official [Quickstart](https://docs.vale.sh/topics/quickstart) explains each step, and the [cheat sheet](/cheat-sheet/) has the settings that you will need next.

### Who uses Vale?

Docs teams at GitLab, Datadog, Docker, Grafana Labs, Elastic, MongoDB and Red Hat publish their Vale rules or configuration. GOV.UK, ING, pnpm and the Rubin Observatory have written about how they use it. See the [case studies](#case-studies) and the [example setups](#example-setups), or the official [adopters](https://vale.sh/adopters) page.
