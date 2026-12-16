# uai-chip-tag



<!-- Auto Generated Below -->


## Overview

Small label that categorizes or tags an item. Use for short keywords or statuses; pair with a text label; avoid using
color alone to convey meaning. Passive by default; with `clickable` (or `href`) it is also an action that leads to what
it names (a destination, a filter): a native button (or link) inside, with the focus ring, Enter and Space, and `uaiClick`.

## Properties

| Property    | Attribute    | Description                                                                                                                                                                                                                                                                                                   | Type                    | Default     |
| ----------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- | ----------- |
| `ariaLabel` | `aria-label` | Accessible name of the action, when the text alone does not say where it goes. Only with clickable or href.                                                                                                                                                                                                   | `string`                | `null`      |
| `clickable` | `clickable`  | If true, the chip is an action: a native button inside, with the focus ring, Enter and Space, and `uaiClick`. Use when the chip leads to what it names (go to a destination, apply a filter); pair with a label that says where it goes; avoid it for passive labels and for actions that need a full button. | `boolean`               | `false`     |
| `color`     | `color`      | Semantic color: system, outline, info, success, warning, danger or disabled. Use for status; pair with the text; avoid arbitrary colors. The legacy default value maps to system.                                                                                                                             | `string`                | `'system'`  |
| `dataTest`  | `data-test`  | Test selector on the chip. Use for automation; pair with semantic queries. Avoid styling by it.                                                                                                                                                                                                               | `string`                | `null`      |
| `disabled`  | `disabled`   | If true, the clickable chip (or link) is disabled: no uaiClick, no navigation, the disabled look. Only with clickable or href.                                                                                                                                                                                | `boolean`               | `false`     |
| `href`      | `href`       | Address the chip leads to: it renders a native link (`a`) and is an action too. Use for navigation; pair with the text; avoid it for in-page actions (use clickable).                                                                                                                                         | `string`                | `null`      |
| `icon`      | `icon`       | Icon name shown before the text. Use to reinforce the meaning; pair with the text; avoid decorative icons.                                                                                                                                                                                                    | `string`                | `undefined` |
| `rel`       | `rel`        | Relationship of the link to the page it leads to. Only with href; `noopener` is added with target `_blank`.                                                                                                                                                                                                   | `string`                | `null`      |
| `size`      | `size`       | Vertical density: sm (compact) or md (short). Use md when the tag stands alone or pairs with larger controls; avoid mixing sizes in the same list.                                                                                                                                                            | `"md" \| "sm"`          | `'sm'`      |
| `target`    | `target`     | Where the link opens, such as `_blank` for another tab. Only with href.                                                                                                                                                                                                                                       | `string`                | `null`      |
| `variant`   | `variant`    | Visual treatment: filled (soft/solid surface) or outline (transparent surface with semantic border). Use outline for lower visual weight; pair with color; avoid mixing styles arbitrarily in one table column.                                                                                               | `"filled" \| "outline"` | `'filled'`  |


## Events

| Event      | Description                                                                                                    | Type                      |
| ---------- | -------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `uaiClick` | Emitted when the clickable chip (or link) is activated by a click, Enter or Space. Not emitted while disabled. | `CustomEvent<MouseEvent>` |


## Slots

| Slot | Description    |
| ---- | -------------- |
|      | The chip text. |


## Shadow Parts

| Part     | Description                                                                    |
| -------- | ------------------------------------------------------------------------------ |
| `"chip"` | The chip container: a `div`, or the native `button` (clickable) or `a` (href). |


## Dependencies

### Depends on

- [uai-icon](../uai-icon)
- [uai-typo](../uai-typo)

### Graph
```mermaid
graph TD;
  uai-chip-tag --> uai-icon
  uai-chip-tag --> uai-typo
  style uai-chip-tag fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
