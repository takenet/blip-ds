# uai-card



<!-- Auto Generated Below -->


## Overview

Structured surface for grouping related information, metrics, charts, and actions.
Use with `heading`, `description`, and named slots (`icon`, `actions`, `media`, `footer`) or `uai-card-*` subcomponents;
pair with `UaiGrid` for multi-card rows; set `clickable` when the whole card triggers one action (hover lifts the card); cards with their own controls stay passive.

## Properties

| Property      | Attribute      | Description                                                                                                                                                                                                                                                                                                                               | Type                                          | Default     |
| ------------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- | ----------- |
| `bgColor`     | `bg-color`     | <span style="color:red">**[DEPRECATED]**</span> UAI Card always uses `--uai-surface-paper`; custom background colors are ignored.<br/><br/>                                                                                                                                                                                               | `string`                                      | `undefined` |
| `borderColor` | `border-color` | <span style="color:red">**[DEPRECATED]**</span> UAI Card always uses `--uai-border-default`; custom border colors are ignored.<br/><br/>                                                                                                                                                                                                  | `string`                                      | `undefined` |
| `clickable`   | `clickable`    | Makes the whole card a single action: focusable, activated by click, Enter or Space, and lifted on hover. Use when the card opens a detail or navigates; pair with `onUaiClick` and a descriptive `heading`; avoid placing other controls inside a clickable card (nested interactive elements); use a passive card with actions instead. | `boolean`                                     | `false`     |
| `dataTest`    | `data-test`    | Automation selector applied to the inner card surface. Use in automated tests; pair with accessible role queries; avoid styling by this attribute.                                                                                                                                                                                        | `string`                                      | `null`      |
| `description` | `description`  | Supporting description displayed below `heading` in the card header. Use to clarify metric scope or period; pair with `heading` and `size="md"`; avoid long paragraphs.                                                                                                                                                                   | `string`                                      | `''`        |
| `heading`     | `heading`      | Primary title displayed in the card header. Use a short noun phrase; pair with `description`, `headingTag`, or `slot="actions"`; avoid duplicating a `uai-card-title` inside `slot="header"`.                                                                                                                                             | `string`                                      | `''`        |
| `headingTag`  | `heading-tag`  | Semantic HTML tag rendered for `heading` (`h2`, `h3`, `h4`, `h5`, `h6`, or `p`). Use to match the surrounding document outline (`h3` by default); pair with `uai-section-title`; avoid skipping heading levels.                                                                                                                           | `"h2" \| "h3" \| "h4" \| "h5" \| "h6" \| "p"` | `'h3'`      |
| `height`      | `height`       | Explicit CSS height applied to the card host. Use token-based values or `100%` when stretching in a grid; pair with `width`; avoid hardcoded pixel heights that clip dynamic content.                                                                                                                                                     | `string`                                      | `null`      |
| `imageAlt`    | `image-alt`    | Accessible alternative text for `imageSrc` (empty string when decorative). Use to describe informative media; pair with `imageSrc`; avoid repeating the `heading` text.                                                                                                                                                                   | `string`                                      | `''`        |
| `imageSrc`    | `image-src`    | Optional cover image URL rendered in the top media region. Use for illustrated or editorial cards; pair with `imageAlt` when informative; avoid combining with `slot="media"`.                                                                                                                                                            | `string`                                      | `null`      |
| `selectable`  | `selectable`   | <span style="color:red">**[DEPRECATED]**</span> Selection state does not exist in Figma UAI Card; use an explicit `uai-checkbox` or `uai-radio` inside the card instead.<br/><br/>                                                                                                                                                        | `boolean`                                     | `undefined` |
| `selected`    | `selected`     | <span style="color:red">**[DEPRECATED]**</span> Selection state does not exist in Figma UAI Card; manage selection with `uai-checkbox` or `uai-radio` instead.<br/><br/>                                                                                                                                                                  | `boolean`                                     | `undefined` |
| `size`        | `size`         | Spacing preset of the card layout (`sm` or `md`). Use `sm` for compact KPI/indicator cards and `md` for cards with subtitle or full charts; pair with `heading` and `description`; avoid arbitrary padding overrides.                                                                                                                     | `"md" \| "sm"`                                | `'sm'`      |
| `width`       | `width`        | Explicit CSS width applied to the card host. Use `100%` or `fit-content` according to layout; pair with `UaiGrid` in multi-column rows; avoid fixed pixel widths in responsive layouts.                                                                                                                                                   | `string`                                      | `null`      |


## Events

| Event      | Description                                                                                                                                 | Type                |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| `uaiClick` | Emitted when a `clickable` card is activated by click, Enter or Space; not emitted when the activation starts on a control inside the card. | `CustomEvent<void>` |


## Slots

| Slot        | Description                                                                               |
| ----------- | ----------------------------------------------------------------------------------------- |
|             | Main body content of the card (metrics, progress bars, charts, text, or `uai-card-body`). |
| `"actions"` | Optional trailing action controls (such as `uai-icon-button`) in the header.              |
| `"footer"`  | Optional footer content or `uai-card-footer`.                                             |
| `"header"`  | Optional custom header content or `uai-card-header`.                                      |
| `"icon"`    | Optional leading icon or `uai-icon-box` in the header.                                    |
| `"media"`   | Optional top media or cover image.                                                        |


## Shadow Parts

| Part       | Description                            |
| ---------- | -------------------------------------- |
| `"body"`   | The main content slot container.       |
| `"card"`   | The card surface container.            |
| `"footer"` | The footer region when rendered.       |
| `"header"` | The header region when rendered.       |
| `"media"`  | The top media container when rendered. |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
