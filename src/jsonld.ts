import type { Entry } from "./list";
import { home, list, type Page, url } from "./site";

const website = { "@id": `${url(home)}#website` };

const vale = {
  "@type": "SoftwareApplication",
  name: "Vale",
  url: "https://vale.sh",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "macOS, Linux, Windows",
};

export const websiteNode = {
  "@type": "WebSite",
  ...website,
  url: url(home),
  name: list.title,
  description: home.description,
  inLanguage: "en",
};

const pageNode = (type: string, page: Page, updated: Date) => ({
  "@type": type,
  "@id": `${url(page)}#page`,
  url: url(page),
  name: page.title,
  description: page.description,
  inLanguage: "en",
  isPartOf: website,
  dateModified: updated.toISOString(),
  about: vale,
});

export const collectionNode = (page: Page, updated: Date, entries: Entry[]) => ({
  ...pageNode("CollectionPage", page, updated),
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: entries.length,
    itemListElement: entries.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      url: entry.url,
    })),
  },
});

export const articleNode = (page: Page, updated: Date) => ({
  ...pageNode("TechArticle", page, updated),
  headline: page.heading,
});

export const breadcrumbNode = (page: Page) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: list.title, item: url(home) },
    { "@type": "ListItem", position: 2, name: page.heading, item: url(page) },
  ],
});
