---
title: "Vale tools: rule playground, config generator and audit"
description: "{count} web apps and utilities for Vale: a playground for testing rules, a .vale.ini generator, a style audit, a builder for rule docs and more."
heading: Tools for Vale rules
topic: Vale tools
---

### How do I create a .vale.ini file?

Vale has no `init` command. Use the [Config Generator](https://vale.sh/generator), a web form that builds the file from your file types and style choices. Or write the file by hand. This one is enough to start:

```ini
StylesPath = styles
MinAlertLevel = suggestion

[*.md]
BasedOnStyles = Vale
```

Then run `vale sync`, which creates the `styles` folder.

### How do I test a rule before I use it?

Paste the rule and some sample text into [Vale Studio](https://studio.vale.sh), which runs in the browser. For the rules in a repository, keep test cases beside them and run `vale test`.

### How do I write my own rule?

Create a folder for your style in the `StylesPath`, and add one YAML file for each rule. This rule flags two filler words:

```yaml
# styles/House/Filler.yml
extends: existence
message: "Remove '%s'."
level: warning
ignorecase: true
tokens:
  - obviously
  - just
```

Then add `House` to `BasedOnStyles`. The [styles guide](https://docs.vale.sh/topics/styles) explains each type of check, and [Std](https://github.com/vale-cli/Std) has rules that you can extend.

### Can I try Vale without installing it?

Yes. [Vale Studio](https://studio.vale.sh) runs rules on sample text in the browser, and [Vale CMS](https://cms.vale.sh) lints the files in a local folder as you type.
