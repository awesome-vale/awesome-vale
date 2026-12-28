## Commands

```sh
vale README.md docs/            # lint files and folders
vale --glob='*.md' docs/        # lint only the files that match a pattern
cat draft.md | vale --ext=.md   # lint text from standard input as Markdown
vale sync                       # download the packages that your config names
vale ls-config                  # print the configuration that a run uses
vale ls-dirs                    # print where Vale looks for your global settings
vale test                       # run the test cases that you keep beside your rules
vale mcp                        # start the MCP server for AI assistants
vale --version                  # print the version
```

## A starter .vale.ini

```ini
# The folder for styles. `vale sync` creates it.
StylesPath = styles

# The lowest level that Vale reports: suggestion, warning or error.
MinAlertLevel = suggestion

# The packages that `vale sync` downloads.
Packages = Google

# The styles that run on Markdown files. The `Vale` style is built in.
[*.md]
BasedOnStyles = Vale, Google
```

Save the file in the root of your project, then run `vale sync`. The [packages](/packages/) page lists the styles that you can use.

## Turn rules on and off

Each alert ends with the name of its rule, such as `Google.We`. Use that name in `.vale.ini`, below a section such as `[*.md]`:

```ini
Google.We = NO            # turn one rule off
Google.Will = error       # change the level of one rule
write-good = suggestion   # set the level of every rule in a style
```

You can also use comments in the text. In Markdown and HTML:

```markdown
<!-- vale off -->

Vale skips this text.

<!-- vale on -->

<!-- vale Google.We = NO -->

Vale skips one rule here.

<!-- vale Google.We = YES -->
```

Other formats have their own form of the same comments:

```text
MDX                {/* vale off */}
AsciiDoc           pass:[<!-- vale off -->]
reStructuredText   .. vale off
```

## Ignore files and text

```ini
# Never lint these paths. This key needs Vale 3.29.0 or later.
IgnoredPaths = vendor/**, CHANGELOG.md

[*.md]
BasedOnStyles = Vale, Google

# Skip inline text that matches a pattern, such as {{ variables }}.
TokenIgnores = (\{\{.+?\}\})

# Skip each block that matches a pattern.
BlockIgnores = (?s)(<!-- generated -->.*?<!-- /generated -->)
```

Vale skips code blocks and inline code without any setting.

## Vocabulary

A vocabulary holds the terms of your project. Create two files, with one term on each line:

```text
styles/config/vocabularies/Product/accept.txt
styles/config/vocabularies/Product/reject.txt
```

Then name the vocabulary at the top of `.vale.ini`:

```ini
Vocab = Product
```

- A term in `accept.txt` passes the spelling check. Vale also reports the term when it has other capitals, such as `Kubectl` for `kubectl`.
- A term in `reject.txt` is an error each time it appears.
- Each term is a regular expression, and case matters. `[Oo]bservability` accepts both forms.

These checks belong to the built-in `Vale` style, so keep `Vale` in `BasedOnStyles`.

## Alert levels and exit codes

A rule has one of three levels: `suggestion`, `warning` or `error`. Only errors change the exit code:

```text
0   Vale found no errors. Warnings and suggestions do not count.
1   Vale found one error or more.
2   Vale could not run. For example, it found no .vale.ini.
```

```sh
vale --minAlertLevel=error docs/   # report only the errors
vale --no-exit docs/               # report the alerts, but exit with 0
```

## Output formats

```sh
vale --output=line docs/   # one alert on each line, for editors and scripts
vale --output=JSON docs/   # JSON, with the rule, level, position and fix of each alert
```

The `line` format looks like this:

```text
doc.md:3:1:Google.We:Try to avoid using first-person plural like 'We'.
```

For GitHub annotations, GitLab Code Quality, JUnit, reviewdog and SARIF, use the templates in the [Formats](https://github.com/vale-cli/Formats) package.

## Where Vale finds its settings

Vale uses the first of these that it finds:

1. The file that `--config` names.
2. The file that the `VALE_CONFIG_PATH` variable names.
3. A `.vale.ini` in the current folder, then in each folder above it, then in your home folder.

Vale also reads a global file, below the project file. `vale ls-dirs` prints its path, and `--no-global` leaves it out.

Two errors are common in a new project:

```text
E100 [.vale.ini not found] Runtime error
```

Vale found no settings file. Create a `.vale.ini`, or name one with `--config`.

```text
The StylesPath '/path/to/styles' doesn't exist.
```

The styles are not installed. Run `vale sync`.

## Write a rule

A rule is one YAML file in the folder of a style. The folder and the file give the rule its name: `styles/House/Filler.yml` is `House.Filler`.

This rule flags words:

```yaml
extends: existence
message: "Remove '%s'."
level: warning
ignorecase: true
tokens:
  - obviously
  - just
```

This rule replaces words:

```yaml
extends: substitution
message: "Use '%s' instead of '%s'."
level: error
ignorecase: true
swap:
  e-mail: email
  log-in: login
```

Add the style to `BasedOnStyles` to run its rules. Test a rule in [Vale Studio](https://studio.vale.sh) before you add it. The [styles guide](https://docs.vale.sh/topics/styles) in the official docs explains the other types of check.
