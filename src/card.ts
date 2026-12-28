import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";
import icon from "../public/favicon.svg?raw";
import { home, list, type Page, url } from "./site";

type Child = Element | string;
type Element = { type: string; props: Record<string, unknown> & { children?: Child[] } };

const h = (type: string, props: Record<string, unknown>, ...children: Child[]): Element => ({
  type,
  props: { ...props, children },
});

const svgImage = (svg: string) => `data:image/svg+xml,${encodeURIComponent(svg)}`;

const squiggle = svgImage(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 122 12"><path d="M1 8q7.5-8 15 0t15 0 15 0 15 0 15 0 15 0 15 0 15 0" fill="none" stroke="#90d454" stroke-width="3" stroke-linecap="round"/></svg>',
);

const require = createRequire(`${process.cwd()}/`);
const inter = (weight: 400 | 600) => ({
  name: "Inter",
  weight,
  style: "normal" as const,
  data: readFileSync(require.resolve(`@fontsource/inter/files/inter-latin-${weight}-normal.woff`)),
});

// The share image of a page: its heading with a wavy line under "Vale", its description and its address.
export async function cardResponse(page: Page): Promise<Response> {
  const size = page.heading.length > 14 ? 88 : 124;
  const word = (text: string) =>
    text === "Vale"
      ? h(
          "div",
          { style: { display: "flex", flexDirection: "column" } },
          text,
          h("img", { src: squiggle, style: { width: "100%", height: size * 0.18, marginTop: 4 } }),
        )
      : h("div", { style: { display: "flex" } }, text);

  const card = h(
    "div",
    {
      style: {
        width: 1200,
        height: 630,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "#0e100c",
        color: "#f5f7f3",
        fontFamily: "Inter",
      },
    },
    h(
      "div",
      { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
      h("div", { style: { color: "#90d454", fontSize: 30, fontWeight: 600 } }, page === home ? "Community list" : list.title),
      h("img", { src: svgImage(icon), width: 64, height: 64 }),
    ),
    h(
      "div",
      { style: { display: "flex", flexDirection: "column" } },
      h(
        "div",
        {
          style: {
            display: "flex",
            flexWrap: "wrap",
            columnGap: size * 0.26,
            fontSize: size,
            fontWeight: 600,
            letterSpacing: size * -0.03,
            lineHeight: 1.08,
          },
        },
        ...page.heading.split(" ").map(word),
      ),
      h("div", { style: { marginTop: 28, maxWidth: 1000, color: "#afb6a5", fontSize: 30, lineHeight: 1.4 } }, page.description),
    ),
    h("div", { style: { color: "#90d454", fontSize: 30, fontWeight: 600 } }, url(page).replace(/^https?:\/\/|\/$/g, "")),
  );

  const svg = await satori(card, { width: 1200, height: 630, fonts: [inter(400), inter(600)] });
  const png = new Resvg(svg).render().asPng();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}
