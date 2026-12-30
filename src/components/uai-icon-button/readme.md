# uai-icon-button



<!-- Auto Generated Below -->


## Overview

Square icon-only action button for toolbars, card headers, and compact controls.
Use `variant="ghost"` or `variant="outline"` for secondary actions and `variant="solid"` for high-emphasis triggers;
pair with `aria-label` or `aria-labelledby` so assistive technologies announce the action; avoid omitting an accessible name.

## Properties

| Property         | Attribute         | Description                                                                                                                                                                                                                                      | Type                                                 | Default     |
| ---------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------- | ----------- |
| `ariaLabel`      | `aria-label`      | Accessible name forwarded to the inner `<button>`. Required when `aria-labelledby` is not set. Use a concise verb phrase (e.g. `"Mais opções"`); pair with icon-only triggers; avoid leaving empty.                                              | `string`                                             | `null`      |
| `ariaLabelledby` | `aria-labelledby` | External element ID(s) whose text is resolved from the light DOM and forwarded as the button's accessible name. Use when a visible label already describes the button; pair with valid IDs; avoid pointing to empty elements.                    | `string`                                             | `null`      |
| `color`          | `color`           | Semantic color of the action (`primary`, `content`, `positive`, or `negative`). Use `content` for neutral outline/ghost actions and `negative` for destructive actions; pair with `variant`; avoid `positive`/`negative` for navigation.         | `"content" \| "negative" \| "positive" \| "primary"` | `'primary'` |
| `dataTest`       | `data-test`       | Selector attribute forwarded to the inner `<button>` for automated tests. Use in automated test suites; pair with accessible role/name queries; avoid styling by this attribute.                                                                 | `string`                                             | `null`      |
| `disabled`       | `disabled`        | If true, disables the native button and prevents `uaiClick` emission. Use when the action is temporarily unavailable; pair with contextual explanation or tooltip; avoid disabling without clear reason.                                         | `boolean`                                            | `false`     |
| `icon`           | `icon`            | Name of the glyph from the UAI icon font. When omitted, nothing is rendered. Use a valid glyph name from `blip-tokens`; pair with `aria-label` or `aria-labelledby`; avoid omitting `icon`.                                                      | `string`                                             | `null`      |
| `iconTheme`      | `icon-theme`      | Style of the UAI icon glyph (`outline` or `solid`). Use `outline` by default and `solid` for active/filled states; pair with `icon`; avoid mixing styles in the same toolbar.                                                                    | `"outline" \| "solid"`                               | `'outline'` |
| `loading`        | `loading`         | If true, renders a loading spinner instead of the icon and prevents `uaiClick` emission. Use during async submission; pair with `aria-label` describing the action; avoid combining with `disabled`.                                             | `boolean`                                            | `false`     |
| `size`           | `size`            | Control size (`compact`, `short`, `medium`, or `large`), mapped to `control-height/*` tokens. Use `compact` or `short` in cards/tables and `medium` alongside inputs; pair with adjacent controls of matching height; avoid arbitrary CSS sizes. | `"compact" \| "large" \| "medium" \| "short"`        | `'medium'`  |
| `type`           | `type`            | Native button type (`button`, `submit`, or `reset`). Use `button` for UI actions and `submit` inside forms; pair with form handlers; avoid `reset` unless explicitly needed.                                                                     | `"button" \| "reset" \| "submit"`                    | `'button'`  |
| `variant`        | `variant`         | Visual emphasis of the button (`solid`, `outline`, or `ghost`). Use `ghost` in card headers and toolbars, `outline` for secondary controls, and `solid` for primary actions; pair with `color`; avoid `loading` on `ghost`.                      | `"ghost" \| "outline" \| "solid"`                    | `'solid'`   |


## Events

| Event      | Description                                                                                | Type                      |
| ---------- | ------------------------------------------------------------------------------------------ | ------------------------- |
| `uaiClick` | Emitted when the button is activated by pointer or keyboard while enabled and not loading. | `CustomEvent<MouseEvent>` |


## Methods

### `isActive(value: boolean) => Promise<void>`

Controls the visual active/pressed state of the button programmatically.

#### Parameters

| Name    | Type      | Description |
| ------- | --------- | ----------- |
| `value` | `boolean` |             |

#### Returns

Type: `Promise<void>`




## Shadow Parts

| Part       | Description                |
| ---------- | -------------------------- |
| `"button"` | The native button element. |


## Dependencies

### Used by

 - [uai-textarea-chat](../uai-textarea-chat)
 - [uai-upload](../uai-upload)

### Depends on

- [uai-spinner](../uai-spinner)
- [uai-icon](../uai-icon)

### Graph
```mermaid
graph TD;
  uai-icon-button --> uai-spinner
  uai-icon-button --> uai-icon
  uai-textarea-chat --> uai-icon-button
  uai-upload --> uai-icon-button
  style uai-icon-button fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
