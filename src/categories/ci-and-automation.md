---
title: "Run Vale in CI: GitHub Actions, GitLab and pre-commit"
description: "{count} ways to run Vale on every commit or pull request: the official GitHub Action, pre-commit hooks, GitLab and CircleCI setups, and meta-linters."
heading: Vale in CI
topic: Vale in CI
---

### How do I run Vale in GitHub Actions?

Use [vale-action](https://github.com/vale-cli/vale-action), the official action. This workflow lints each pull request:

```yaml
name: vale
on: [pull_request]

jobs:
  vale:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: vale-cli/vale-action@v3
```

The action installs Vale, runs `vale sync` and reports the alerts on the lines that the pull request adds. Set `reporter: github-pr-review` to get fixes as suggested changes that a reviewer can commit.

### How do I run Vale as a pre-commit hook?

Add the hooks from the Vale repository to your `.pre-commit-config.yaml`:

```yaml
repos:
  - repo: https://github.com/vale-cli/vale
    rev: v3.32.0
    hooks:
      - id: vale-sync
      - id: vale
        args: [--output=line, --minAlertLevel=error]
```

`vale-sync` installs your packages, and `vale` lints the files in the commit.

### Why does my CI job pass when Vale reports warnings?

Vale exits with code 1 only when it finds an alert at the `error` level. Warnings and suggestions leave the exit code at 0. To fail the job on a rule, raise that rule to `error` in your `.vale.ini`:

```ini
Google.We = error
```

vale-action is more lenient: it passes whatever Vale reports, until you set `fail_on_error: true`.

### What does "exited with code 2" mean?

Vale could not run. The usual causes are a missing `.vale.ini`, styles that are not installed because `vale sync` did not run, and a rule file that does not load. Run the same command in a terminal to read the message.

### How do I show Vale alerts in GitLab, Jenkins or code scanning?

Use an output template. The [Formats](https://github.com/vale-cli/Formats) package has templates for GitLab Code Quality, JUnit, SARIF, reviewdog and GitHub annotations. Pass a template to Vale with `--output`.
