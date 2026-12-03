# uai-icon-box



<!-- Auto Generated Below -->


## Overview

Passive rounded surface container that frames a UAI icon or custom slotted graphic.
Use alongside card headings or KPI indicators; pair with `aria-label` only when the icon conveys standalone meaning;
avoid using it as an interactive button (use `uai-icon-button` instead).

## Properties

| Property    | Attribute    | Description                                                                                                                                                                                                               | Type                   | Default     |
| ----------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- | ----------- |
| `ariaLabel` | `aria-label` | Accessible label when the icon box communicates standalone meaning; otherwise the box is decorative. Use only when no visible text describes the icon; pair with concise noun phrases; avoid repeating adjacent headings. | `string`               | `null`      |
| `dataTest`  | `data-test`  | Selector attribute applied to the box container for automated tests. Use in automated test suites; pair with semantic queries; avoid styling by this attribute.                                                           | `string`               | `null`      |
| `icon`      | `icon`       | Name of the glyph from the UAI icon font. When omitted, renders the default slot content. Use a valid glyph name from `blip-tokens`; pair with `iconTheme`; avoid combining `icon` with slotted SVG children.             | `string`               | `null`      |
| `iconTheme` | `icon-theme` | Style of the UAI icon glyph (`outline` or `solid`). Use `outline` for standard analytical headers and `solid` for emphasized indicators; pair with `icon`; avoid mixing themes in the same card group.                    | `"outline" \| "solid"` | `'outline'` |
| `size`      | `size`       | Scale of the icon container (`sm`, `md`, or `lg`). Use `sm` in compact rows, `md` in card headers, and `lg` in empty states; pair with `uai-card`; avoid custom pixel sizes.                                              | `"lg" \| "md" \| "sm"` | `'md'`      |


## Slots

| Slot | Description                   |
| ---- | ----------------------------- |
|      | Optional custom icon content. |


## Shadow Parts

| Part    | Description             |
| ------- | ----------------------- |
| `"box"` | The icon box container. |


## Dependencies

### Depends on

- [uai-icon](../uai-icon)

### Graph
```mermaid
graph TD;
  uai-icon-box --> uai-icon
  style uai-icon-box fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
