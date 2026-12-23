<p align="center">
  <img src="./src/assets/images/uai-readme-cover.png" alt="UAI Design System — Blip" width="100%" />
</p>

<h1 align="center">UAI Design System</h1>

<p align="center">
  Blip's Design System and Web Components library — built with StencilJS, powered by <code>blip-tokens</code>, and ready for any framework.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/blip-ds/v/rc"><img src="https://img.shields.io/npm/v/blip-ds/rc?label=blip-ds%20%40rc&color=0080ff" alt="blip-ds rc version" /></a>
  <a href="https://www.npmjs.com/package/blip-ds-react/v/rc"><img src="https://img.shields.io/npm/v/blip-ds-react/rc?label=blip-ds-react%20%40rc&color=0080ff" alt="blip-ds-react rc version" /></a>
  <a href="https://www.npmjs.com/package/blip-tokens"><img src="https://img.shields.io/npm/v/blip-tokens?label=blip-tokens&color=0080ff" alt="blip-tokens version" /></a>
  <a href="https://github.com/takenet/blip-ds/blob/v2/LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License" /></a>
</p>

<p align="center">
  <a href="https://takenet.github.io/blip-ds/v2/?path=/docs/welcome--welcome"><strong>Storybook</strong></a> ·
  <a href="https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=0-1"><strong>Figma — UAI Core Components</strong></a> ·
  <a href="https://www.figma.com/design/xNgjSCmKfbgd3ed5mIPdHo/UAI-Design-Tokens?node-id=0-1"><strong>Figma — UAI Design Tokens</strong></a> ·
  <a href="https://github.com/takenet/blip-ds/releases"><strong>Releases</strong></a>
</p>

---

## Overview

**UAI Design System** (`blip-ds` v2) provides accessible, themeable, framework-agnostic UI primitives (`uai-*`) built with [StencilJS](https://stenciljs.com/), alongside auto-generated React wrappers (`blip-ds-react`) and semantic design tokens (`blip-tokens`).

- **Framework agnostic:** standards-compliant Web Components for React, Angular, Vue, or vanilla JS.
- **Semantic theming:** light and dark modes driven by `blip-tokens` 2.x CSS custom properties.
- **First-class React DX:** typed wrappers with native event handling, ref forwarding, and React 18 & 19 support.
- **Micro-frontend safe:** scoped custom element tags (`ds-<hash>-uai-*`) to isolate versions inside host apps.
- **Tested end-to-end:** Stencil unit/E2E suites plus Playwright functional and visual regression tests.

## Packages

| Package | Description | Install (v2 RC) |
| --- | --- | --- |
| [`blip-ds`](https://www.npmjs.com/package/blip-ds) | Core Web Components built with StencilJS | `npm install blip-ds@rc` |
| [`blip-ds-react`](https://www.npmjs.com/package/blip-ds-react) | Auto-generated React wrappers (React 18 & 19) | `npm install blip-ds-react@rc` |
| [`blip-tokens`](https://www.npmjs.com/package/blip-tokens) | Semantic design tokens, typography, and asset manifest | `npm install blip-tokens` |

## Architecture

UAI Design System is structured in three layers that stay synchronized across releases:

- **Design Tokens (`blip-tokens` 2.x):** the single source of truth for Blip's visual language — semantic color tokens (light & dark themes), typography, spacing, border radius, elevation, icon fonts, and the artwork manifest. Component styles in `blip-ds` consume these tokens via SCSS variables and CSS custom properties (`--uai-*`), so visual updates propagate consistently across every component and product.
- **Core Web Components (StencilJS — `blip-ds`):** every component (`uai-*` and legacy `bds-*`) is authored once in TypeScript + SCSS and compiled by [StencilJS](https://stenciljs.com/) into standards-compliant, lazy-loaded Web Components with full type definitions. Because they run natively in the browser, the same components work in React, Angular, Vue, or plain HTML.
- **React Wrappers (`blip-ds-react`):** auto-generated from the Stencil compiler via `@stencil/react-output-target`, giving React 18 & 19 apps idiomatic JSX props, typed custom-event callbacks, ref forwarding, and optional scoped tags (`blip-ds-react/dist/scoped`) for micro-frontend isolation — always keeping 1:1 API parity with `blip-ds`.

## Quick Start

### Web Components (`blip-ds`)

```bash
npm install blip-ds@rc
```

```ts
import { defineCustomElements } from 'blip-ds/loader';

defineCustomElements(window);
```

```html
<uai-button variant="primary">Get started</uai-button>
```

### React (`blip-ds-react`)

```bash
npm install blip-ds-react@rc
```

```tsx
import { UaiButton } from 'blip-ds-react';

export function Example() {
  return (
    <UaiButton variant="primary" onUaiClick={() => console.log('Clicked')}>
      Get started
    </UaiButton>
  );
}
```

### Scoped tags (micro frontends)

A micro frontend running inside a host app that already registered `blip-ds` (such as Blip Portal) can register its own version under a tag prefix (`ds-<hash>-uai-button`), avoiding version collisions. Import components from `blip-ds-react/dist/scoped` (or call `scopeTags()` from `blip-ds/dist/components` before defining any component). UAI icons register the icon font of their own `blip-tokens` release, so new icons work in the micro frontend without updating the host app.

See **Integrations / Tags com prefixo (micro frontends)** in the [Storybook](https://takenet.github.io/blip-ds/v2/?path=/docs/welcome--welcome) for setup details and pitfalls.

## Resources

- **[Storybook (v2)](https://takenet.github.io/blip-ds/v2/?path=/docs/welcome--welcome)** — Interactive component playground, API docs, and migration guides
- **[UAI Core — Components (Figma)](https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=0-1)** — Component specs, variants, and usage guidelines
- **[UAI Design Tokens (Figma)](https://www.figma.com/design/xNgjSCmKfbgd3ed5mIPdHo/UAI-Design-Tokens?node-id=0-1)** — Color, spacing, typography, radius, and elevation tokens
- **[Design Portal](https://design.blip.ai/)** — Brand and design guidelines

In Storybook, start with **Getting Started**, then explore **Foundations** and the categorized **Components**. Components, snippets, and templates stay in their respective BDS sections until they are migrated to UAI, even if they are not individually deprecated. **Releases** follows **Templates**, just before the collapsed BDS sections. Existing story links continue to work after navigation changes.

The Storybook theme applies to the navigation, documentation, and examples, and is remembered in the browser. A language selector is available in the Storybook toolbar for English (default), Brazilian Portuguese, and Spanish, and remembers the chosen locale in the browser. You can also append `&globals=locale:pt-BR` or `&globals=locale:es` to a Storybook URL (`locale:en` for English). Sidebar labels are mapped by their existing Storybook IDs in `.storybook/sidebar-labels.mjs`; component names and routes must remain unchanged.

Production Storybook publication is blocked until `npm run storybook:check-localization` passes (also checked on pull requests). Use `npm run storybook:check-localization -- --all` to list all outstanding reviews. It inventories Storybook configuration and documentation sources (`.storybook`, `src/pages`, `src/**/*.mdx`, `src/**/*.stories.*`, and `src/**/*.locales.json`) and compares each file with the human review recorded in `storybook-localization-audit.json`. For each reviewed file, record its SHA-256 digest and either `{"kind":"localized","locales":["en","pt-BR","es"]}` after checking all three languages, or `{"kind":"neutral","reason":"..."}` for content with no translatable text. Code examples, component names, props, and identifiers must remain unchanged; document deliberate exclusions in the review. New, changed, or deleted Storybook files require review. This guard verifies review coverage and file integrity, not translation quality; package releases and PR previews are not blocked by it.

## Development

### Prerequisites

- **Node.js 24 LTS** (exact version pinned in `.nvmrc`)
- **npm 12.2.1**

Stencil's integrated test runner requires Jest 29. TypeScript 6 is used because the asset guard and Storybook source extraction depend on its compiler API, which is not compatible with TypeScript 7. The React wrappers support React 18.3.1 and React 19 consumers.

### Commands

```bash
# Clone the repository
git clone https://github.com/takenet/blip-ds.git
cd blip-ds

# Select the supported LTS and install locked dependencies
nvm install
nvm use
npm install --global npm@12.2.1
npm ci --strict-peer-deps

# Start development environment (Stencil + Storybook)
npm run dev

# Start Storybook only
npm run storybook

# Build core library and React wrappers
npm run build
npm run build:react

# Run tests
npm run test
npm run test -- -- <componentFolder>
npm run test:playwright
```

### Project Structure

```text
├── src/
│   ├── components/        # StencilJS web components (uai-* & legacy bds-*)
│   ├── assets/            # Static assets
│   ├── globals/           # Global styles and design token imports
│   ├── pages/             # Storybook documentation pages
│   ├── snippets/          # Reusable UI pattern examples
│   ├── templates/         # Full page layout templates
│   └── utils/             # Shared utilities and helpers
├── blip-ds-react/         # Auto-generated React wrapper components
├── tests/playwright/      # Functional and visual regression tests
└── scripts/               # Asset manifest, token lint, and migration checks
```

## Versioning & Release Branches

`blip-ds` follows [Semantic Versioning](https://semver.org/).

- **`v2`** — Current UAI Design System (`2.x` Release Candidate, recommended for new projects)
- **`main`** — Legacy `1.x` maintenance branch (`bds-*`)

<details>
<summary><strong>Asset Delivery & Deployment Requirements</strong></summary>

Artwork is delivered from exact-version global CDN URLs, not application clusters. Images use browser-native URLs; SVG fetching is reserved for inline rendering that preserves inherited colors and icon color props.

`blip-tokens` 2.x provides token values, icon types, and a path/hash manifest. Artwork JSON catalogs, base64 payloads, and SVG files are not required in the npm package. `npm run assets:prepare` reads the installed manifest and generates path metadata only. The build, development, and test scripts run this preparation automatically, without fetching the public CDN or requiring `CDN_ASSETS_VERSION`.

Styles consume the token SCSS files, and extended colors consume their theme JSON. Components do not read `variables.json` or its former `asset-*` source-path entries. Those entries do not need CDN URLs: icons, emojis, logos, illustrations, and loading/upload artwork resolve through the installed manifest instead. Inline SVG rendering preserves icon color controls; illustrations and upload images use native image URLs.

Playwright intercepts the manifest's CDN origin in the shared browser-context fixture before navigation. Known artwork URLs receive a deterministic local SVG; unknown paths receive a local 404, without contacting the CDN. Service workers are blocked so they cannot bypass interception. These tests exercise component rendering and behavior with mocked artwork, not production artwork fidelity or CDN availability. Stencil E2E tests also use local SVG responses.

Released packages use `https://cdn.blip.ai/blip-tokens/<exact-version>/<asset-path>`. The package and manifest versions must match. Local token builds use `unreleased`; ordinary token CI builds require the conventions version, while semantic-release supplies the upcoming exact release version internally. A local token build does not publish its corresponding CDN directory.

### Deployment Requirements

- Publish each release's SVGs and manifest before publishing its npm package. Keep older version directories available for existing consumers.
- Configure working CDN DNS and HTTPS, wildcard CORS, `image/svg+xml` for SVGs, `application/json` for the manifest, and immutable caching on released version paths.
- Applications with a Content Security Policy must allow `https://cdn.blip.ai` in both `connect-src` and `img-src`. Native images do not require `blob:` URLs.
- Install dependencies with `npm ci --strict-peer-deps`. CI uses the lockfile and offline asset checks, not automatic token upgrades or live-CDN verification.
- After deploying the CDN, run `npm run assets:verify` manually outside CI to check the installed version's manifest and asset families. This checks availability, hashes, MIME types, CORS, and immutable caching. Do not enable production consumers until this succeeds.

</details>

## Contributing

Contributions are welcome! Please see the [Contributing Guide](CONTRIBUTING.md) for our development workflow, code standards, testing requirements, and pull request process.

## License

`blip-ds` is licensed under the [MIT License](./LICENSE).