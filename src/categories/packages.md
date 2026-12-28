---
title: "Vale packages: {count} style guides and rule sets"
description: "{count} Vale packages in one list: rules for the Google, Microsoft and Red Hat style guides, and checks for clarity, inclusive language, AI writing and markup."
heading: Vale packages and styles
topic: Vale packages
---

### What is the difference between a rule, a style and a package?

A rule is one YAML file that makes one check, such as "write email, not e-mail". A style is a folder of rules, and you list its name in `BasedOnStyles`. A package is an archive that `vale sync` downloads. It can hold a style, a configuration file, or both.

### How do I install a Vale package?

Add the package to `Packages` in your `.vale.ini`, list its style in `BasedOnStyles`, and run `vale sync`:

```ini
StylesPath = styles
Packages = Google, write-good

[*.md]
BasedOnStyles = Vale, Google, write-good
```

A name works for the packages in the [official registry](https://github.com/vale-cli/packages). For any other package, write the address of its `.zip` file in place of the name. Run `vale sync` again each time you change `Packages`.

### Can I use two styles together, such as Google and Microsoft?

Yes. List both in `BasedOnStyles`. The two styles overlap, so some problems get two alerts. For example, `Google.We` and `Microsoft.We` both flag the word "we". Turn off the one that you do not want:

```ini
[*.md]
BasedOnStyles = Vale, Google, Microsoft
Microsoft.We = NO
```

### Which packages flag AI-sounding writing?

Four packages on this list: [ai-tells](https://github.com/tbhb/vale-ai-tells), [AiTells](https://github.com/krishnasunkam/vale-ai-tells), [AvoidAIWriting](https://github.com/conorbronsdon/avoid-ai-writing/tree/main/vale) and [vale-llm-slop](https://github.com/Syntaf/vale-llm-slop). They flag phrases and patterns that are common in text from language models. Vale cannot tell you who wrote a text.

### Does Vale work for languages other than English?

Yes, with limits. Most rules are patterns, so a style can target any language. [Espanol](https://github.com/juanfranbrv/vale-espanol) on this list checks Spanish docs. Rules that need sentences or parts of speech work in English without setup. For French, German and Spanish, set `Lang` in your config, and `vale sync` downloads the language model.
