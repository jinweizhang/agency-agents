# AGENTS.md

This repository is a curated collection of AI agent definitions (Markdown with
YAML frontmatter) plus design-system deliverables under `design/`. There is no
compiled application, package manager, or test framework — the "products" are
the agent files and the Figma design-system exporter.

## Cursor Cloud specific instructions

### Toolchain
- Only runtime dependency is **Node.js** (Node 22 is preinstalled). There is no
  `package.json`, lockfile, or `npm install` step — do not add one.
- Lint scripts are pure Bash under `scripts/` and are committed executable.

### Lint
- Validate agent Markdown: `./scripts/lint-agents.sh` (all files) or pass paths,
  e.g. `./scripts/lint-agents.sh design/design-ui-designer.md`. Frontmatter
  fields `name`, `description`, `color` are required (errors); section checks are
  warnings only.

### Figma design system (`design/untitled-figma/`, file key `Da53RRWqbZpD0lSCdsdDq1`)
- The design tokens/specs are delivered as a **Figma plugin** (`plugin/code.js` +
  `plugin/manifest.json`), machine-readable `tokens.json`, and docs. Writing into
  a Figma file cannot be done from the cloud VM (needs Figma Desktop to run the
  plugin, or an OAuth write-enabled Figma MCP). Reading is available via the
  `f2c-mcp` MCP server (`get_image` / `get_code`), which is preconfigured and
  needs no personal token in this environment.
- To sanity-check the plugin without Figma Desktop, run the headless validator:
  `node design/untitled-figma/plugin/validate.mjs`. It mocks the `figma.*` API,
  executes the plugin, and asserts the page, sections, variable collections,
  color variables, and components are produced.
- To actually write the system into Figma, a human runs the plugin in Figma
  Desktop: **Plugins → Development → Import plugin from manifest…** →
  `design/untitled-figma/plugin/manifest.json` → run **Everzone Design System
  Builder**. See `design/untitled-figma/README.md`.
