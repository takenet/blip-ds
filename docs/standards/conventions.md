# Engineering & Component Conventions

## Project Overview

Blip Design System (`blip-ds`) is a design system component library built with Web Components using StencilJS. The project provides UI components that follow Blip's design guidelines and can be used in various web applications.

## Project Structure

- `/src/` — Source code of the component library
  - `/assets/` — Static assets like images and SVGs
  - `/components/` — Individual web components
  - `/globals/` — Global styles and variables
  - `/pages/` — Documentation pages in MDX format for Storybook, including guides, integration docs, and framework-specific usage
  - `/snippets/` — Reusable code examples demonstrating UI patterns and component combinations as Storybook stories
  - `/templates/` — Full page layout templates showing how components can be combined into complete interfaces
  - `/utils/` — Utility functions and helpers
  - `/view_components/` — View-specific components
- `/blip-ds-react/` — React wrapper components (generated from StencilJS components)

## Core Technologies

### StencilJS

The project uses [StencilJS](https://stenciljs.com/) (v2.16.1) as the core technology for building web components. StencilJS is a compiler that generates standard Web Components that can work in any framework or with no framework at all.

Stencil configuration is located in `stencil.config.ts`.

### React Integration

React wrapper components are auto-generated using `@stencil/react-output-target` to allow usage of these components in React applications.

### Styling

- **SASS** is used for styling via `@stencil/sass`.
- **`blip-tokens`** design tokens are imported for consistent theming.

### Documentation

- **Storybook** is used for component documentation and development.

## Build & Development Commands

- `npm run dev` — Starts development environment with Stencil and Storybook
- `npm run build` — Builds the component library
- `npm run build:react` — Builds the React wrapper components
- `npm run test` — Runs all tests (see [Testing Standards](./testing.md) for full test commands)
- `npm run storybook` — Starts Storybook for component development
- `npm run storybook:build` — Builds static Storybook documentation

## Key Integration Points

### Adding New Components

When adding new components:

1. Create the StencilJS component in `/src/components/`.
2. Ensure it runs correctly with `npm run dev`.
3. React wrappers will be auto-generated in `/blip-ds-react/` with `npm run build:react`.
4. Add Storybook documentation. Use an existing component as a reference for structure and format.
5. Ensure unit tests are written in the component's `test` folder.
6. Ensure e2e tests cover integration scenarios.
7. Ensure both unit and e2e tests pass with `npm run test -- -- <componentFolder>`.
8. Review and update documentation as necessary (component `readme.md` files are automatically generated).

### Versioning & Commits

- The project follows semantic versioning and uses conventional commits for releases.

### Design Tokens

- Design tokens come from the `blip-tokens` package, which should be kept updated.

## Resources

- [GitHub Repository](https://github.com/takenet/blip-ds)
