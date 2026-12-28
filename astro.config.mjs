import { defineConfig, envField } from "astro/config";

export default defineConfig({
  site: "https://awesome-vale.com",
  markdown: { syntaxHighlight: false },
  env: {
    schema: {
      // GitHub Actions sets this, for the links to the repository in the footer.
      GITHUB_REPOSITORY: envField.string({ context: "server", access: "public", optional: true }),
    },
  },
});
