import GithubSlugger from "github-slugger";
import { toHtml } from "hast-util-to-html";
import type { List, Nodes, Paragraph } from "mdast";
import { fromMarkdown } from "mdast-util-from-markdown";
import { toHast } from "mdast-util-to-hast";
import { toString } from "mdast-util-to-string";

export type Entry = {
  name: string;
  url: string;
  source: string;
  description: string;
  descriptionHtml: string;
  searchText: string;
};

export type Group = {
  slug: string;
  title: string;
  introHtml: string;
  entries: Entry[];
};

export type Category = Group & { subcategories: Group[] };

export type AwesomeList = {
  title: string;
  description: string;
  introHtml: string;
  categories: Category[];
};

export function entriesOf(category: Category): Entry[] {
  return [...category.entries, ...category.subcategories.flatMap((sub) => sub.entries)];
}

// These sections are about the list, not part of it.
const SKIPPED = new Set(["Contents", "Contributing", "Footnotes"]);

export function parseList(markdown: string): AwesomeList {
  const slugger = new GithubSlugger();
  let title = "";
  let description = "";
  let introHtml = "";
  const categories: Category[] = [];
  let group: Group | undefined;
  let skipping = false;

  for (const node of fromMarkdown(markdown).children) {
    switch (node.type) {
      case "heading": {
        const text = plainText(node);
        const slug = slugger.slug(text);
        if (node.depth === 1) {
          title = text;
        } else if (node.depth === 2) {
          skipping = SKIPPED.has(text);
          if (skipping) {
            group = undefined;
          } else {
            const category: Category = { slug, title: text, introHtml: "", entries: [], subcategories: [] };
            categories.push(category);
            group = category;
          }
        } else if (node.depth === 3 && !skipping) {
          const category = categories.at(-1);
          if (!category) fail(node, "a ### heading must sit under a ## heading");
          group = { slug, title: text, introHtml: "", entries: [] };
          category.subcategories.push(group);
        } else if (!skipping) {
          fail(node, "use ## for a category and ### for a subcategory");
        }
        break;
      }
      case "blockquote":
        if (categories.length === 0) description = plainText(node);
        break;
      case "paragraph":
        // A paragraph without text, such as the logo, has nothing to show on the site.
        if (!plainText(node)) break;
        if (group) group.introHtml += renderHtml(node);
        else if (categories.length === 0 && !skipping) introHtml += renderHtml(node);
        break;
      case "list":
        if (skipping) break;
        if (!group) fail(node, "a list must sit under a ## or ### heading");
        group.entries.push(...parseEntries(node, categoryPath(categories, group)));
        break;
      case "html":
        break;
      default:
        if (!skipping) fail(node, `a ${node.type} is not allowed here`);
    }
  }

  if (!title) throw new Error("README.md: the list needs a # heading");
  return { title, description, introHtml, categories };
}

function parseEntries(list: List, path: string): Entry[] {
  return list.children.map((item) => {
    const [paragraph, ...rest] = item.children;
    if (paragraph?.type !== "paragraph" || rest.length > 0) {
      fail(item, "write an entry on one line as - [Name](https://…) - Description.");
    }
    const [link, separator, ...tail] = paragraph.children;
    if (link?.type !== "link" || separator?.type !== "text" || !separator.value.startsWith(" - ")) {
      fail(item, "write an entry as - [Name](https://…) - Description.");
    }
    const url = parseUrl(link.url);
    if (!url) fail(link, `${link.url} is not an http or https URL`);
    const description: Paragraph = {
      type: "paragraph",
      children: [{ type: "text", value: separator.value.slice(3) }, ...tail],
    };
    const name = plainText(link);
    const text = plainText(description);
    return {
      name,
      url: url.href,
      source: sourceLabel(url),
      description: text,
      descriptionHtml: renderInline(description),
      searchText: `${name} ${text} ${path}`.toLowerCase(),
    };
  });
}

function categoryPath(categories: Category[], group: Group): string {
  const category = categories.at(-1);
  return category && category !== group ? `${category.title} ${group.title}` : group.title;
}

function parseUrl(value: string): URL | undefined {
  const url = URL.parse(value);
  return url && (url.protocol === "https:" || url.protocol === "http:") ? url : undefined;
}

function sourceLabel(url: URL): string {
  const host = url.hostname.replace(/^www\./, "");
  if (host !== "github.com") return host;
  const [owner, repo] = url.pathname.split("/").filter(Boolean);
  return repo ? `${owner}/${repo}` : host;
}

function plainText(node: Nodes): string {
  return toString(node, { includeImageAlt: false, includeHtml: false }).trim();
}

function renderHtml(node: Nodes): string {
  return toHtml(toHast(node));
}

// The contents of the paragraph, without the <p>, so it fits inside other markup.
function renderInline(paragraph: Paragraph): string {
  const element = toHast(paragraph);
  return element.type === "element" ? toHtml(element.children) : "";
}

function fail(node: Nodes, message: string): never {
  throw new Error(`README.md:${node.position?.start.line ?? "?"}: ${message}`);
}
