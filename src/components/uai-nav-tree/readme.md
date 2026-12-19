# uai-nav-tree-item



<!-- Auto Generated Below -->


## Overview

A node inside a uai-nav-tree (the 1:1 migration of bds-nav-tree-item), indented with a guide line (border-width/default, border/default) aligned with
the parent's icon. It can hold its own uai-nav-tree-item children. Use for the pages of a section; pair with
selected and href for the current page; avoid it outside a uai-nav-tree.

## Properties

| Property            | Attribute        | Description                                                                                                 | Type                     | Default     |
| ------------------- | ---------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------ | ----------- |
| `collapse`          | `collapse`       | Kept from bds-nav-tree-item: how the children of this item close each other ('single' closes the siblings). | `"multiple" \| "single"` | `'single'`  |
| `dataTest`          | `data-test`      | Data test is the prop to specifically test the component action object.                                     | `string`                 | `null`      |
| `disable`           | `disable`        | Disabled state: dimmed, not focusable, clicks and keys ignored.                                             | `boolean`                | `false`     |
| `hasSubpanel`       | `has-subpanel`   | A › chevron at the end, for an item that opens a subpanel. Avoid it with children.                          | `boolean`                | `false`     |
| `href`              | `href`           | Address of the page: the row is a native link (Ctrl+click opens a tab). Pair with target.                   | `string`                 | `null`      |
| `icon`              | `icon`           | UAI icon name before the text. Use sparingly in items; avoid icons that repeat the text.                    | `string`                 | `null`      |
| `iconOnly`          | `icon-only`      | Only the icon shows, with the text in a tooltip. Use with icon, in narrow rails.                            | `boolean`                | `false`     |
| `isOpen`            | `is-open`        | Whether the item is open (its children shown) or, without children, highlighted as in bds-nav-tree-item.    | `boolean`                | `false`     |
| `loading`           | `loading`        | Loading state: a spinner in place of the icon, and clicks are ignored.                                      | `boolean`                | `false`     |
| `secondaryText`     | `secondary-text` | Supporting text below the text.                                                                             | `string`                 | `null`      |
| `selected`          | `selected`       | Marks the item as the current page (aria-current="page", the selected look).                                | `boolean`                | `false`     |
| `target`            | `target`         | Target of the link (with href).                                                                             | `string`                 | `null`      |
| `text` _(required)_ | `text`           | Text of the item. Use a short label.                                                                        | `string`                 | `undefined` |


## Events

| Event             | Description                                                           | Type                                                      |
| ----------------- | --------------------------------------------------------------------- | --------------------------------------------------------- |
| `uaiToogleChange` | When the item opens or closes (or, without children, is highlighted). | `CustomEvent<{ value?: boolean; element: HTMLElement; }>` |


## Methods

### `toggle() => Promise<void>`

Opens or closes the item.

#### Returns

Type: `Promise<void>`




## Slots

| Slot               | Description                                                                   |
| ------------------ | ----------------------------------------------------------------------------- |
|                    | The nested uai-nav-tree-item children.                                        |
| `"header-content"` | Content at the end of the row, before the chevron (a uai-badge with a count). |


## Shadow Parts

| Part       | Description                 |
| ---------- | --------------------------- |
| `"header"` | The row (a link with href). |


## Dependencies

### Depends on

- [uai-spinner](../uai-spinner)
- [uai-icon](../uai-icon)
- [uai-typo](../uai-typo)
- [uai-tooltip](../uai-tooltip)

### Graph
```mermaid
graph TD;
  uai-nav-tree-item --> uai-spinner
  uai-nav-tree-item --> uai-icon
  uai-nav-tree-item --> uai-typo
  uai-nav-tree-item --> uai-tooltip
  uai-tooltip --> uai-typo
  style uai-nav-tree-item fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
