import { type CollectionEntry, getCollection } from "astro:content";
import readme from "../README.md?raw";
import { type Category, entriesOf, parseList } from "./list";

if (!import.meta.env.SITE) throw new Error("set site in astro.config.mjs");
const site = import.meta.env.SITE;

export const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
export const list = parseList(readme);
export const entries = list.categories.flatMap(entriesOf);

// The cheat sheet was checked with this version of Vale.
export const valeVersion = "3.32.0";

// A page that search engines index. The path is relative to the base, and the sources are the files that it is built from.
export type Page = {
  path: string;
  title: string;
  description: string;
  heading: string;
  sources: [string, ...string[]];
};

export type CategoryPage = Page & {
  category: Category;
  count: number;
  topic: string;
  content: CollectionEntry<"categories">;
};

export const home: Page = {
  path: "",
  title: "Awesome Vale: styles, plugins and guides for the Vale linter",
  description: `A curated list of ${entries.length} resources for the Vale prose linter: style guide packages, editor plugins for VS Code and Neovim, CI integrations and guides.`,
  heading: "Awesome Vale",
  sources: ["README.md"],
};

export const cheatSheet: Page = {
  path: "cheat-sheet/",
  title: "Vale cheat sheet: commands, .vale.ini and ignore comments",
  description: `The Vale commands, .vale.ini settings, ignore comments, vocabulary files and exit codes on one page, checked with Vale ${valeVersion}.`,
  heading: "Vale cheat sheet",
  sources: ["src/cheat-sheet.md"],
};

export const href = (page: Page) => `${base}${page.path}`;
export const url = (page: Page) => new URL(href(page), site).href;
export const cardUrl = (page: Page) => new URL(`${base}og${page.path && `/${page.path.slice(0, -1)}`}.png`, site).href;

export async function categoryPages(): Promise<CategoryPage[]> {
  const files = new Map((await getCollection("categories")).map((entry) => [entry.id, entry]));
  const pages = list.categories.map((category) => {
    const content = files.get(category.slug);
    if (!content) {
      throw new Error(`src/categories/${category.slug}.md is missing. Each ## section of README.md needs this file for its page.`);
    }
    files.delete(category.slug);
    const count = entriesOf(category).length;
    const fill = (text: string) => text.replaceAll("{count}", String(count));
    return {
      path: `${category.slug}/`,
      title: fill(content.data.title),
      description: fill(content.data.description),
      heading: content.data.heading,
      sources: ["README.md", `src/categories/${category.slug}.md`],
      category,
      count,
      topic: content.data.topic,
      content,
    } satisfies CategoryPage;
  });
  const [extra] = files.keys();
  if (extra) throw new Error(`src/categories/${extra}.md has no ## section in README.md with that slug.`);
  return pages;
}

export async function pages(): Promise<Page[]> {
  return [home, ...(await categoryPages()), cheatSheet];
}
