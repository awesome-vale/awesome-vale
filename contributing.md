# Contribution guidelines

Thank you for helping. A person reads every suggestion before it goes on the list.

## What goes on the list

An item must:

- Work with Vale 3.
- Have a commit or release in the last 18 months, or be stable and still work.
- Not be archived or deprecated.
- Have docs or a README that explains how to use it.

A package must have real rules that other people can reuse. An article or talk must teach more than how to install Vale and run it.

## How to add an item

1. Search the list to check that the item is not on it already.
2. Add the item to the right section of `README.md`. Keep each section in alphabetical order, except Official resources.
3. Use this format, on one line:

   ```markdown
   - [Name](https://example.com) - Description.
   ```

   - Spell the name the way the project does.
   - Link to the main page of the project, without tracking parameters.
   - Write one sentence that says what the item is or does. Start with a capital letter and end with a period.
   - Do not use words such as "awesome", "powerful" or "best".
4. Run `npm install`, then `npm run lint` and `npm run build`. The build stops with the line number of an entry that does not follow the format.
5. Open a pull request with the title `Add Name`. Add one item per pull request.

## How to remove or update an item

Open an issue or a pull request when a link is dead, a project is archived, or a description is wrong.

## The website

The website at https://awesome-vale.com is built from `README.md` when a change reaches `main`. To see it on your computer, run `npm install` and `npm run dev`.

Each `##` section of `README.md` has its own page on the website. The title, the description and the questions of that page are in a file in `src/categories`, named after the section. If you add or rename a `##` section, add or rename its file too. The build stops and names the file when one is missing.

## The badge

If your project is on the list, you can add this badge to its README:

```markdown
[![Mentioned in Awesome Vale](https://awesome.re/mentioned-badge.svg)](https://awesome-vale.com)
```
