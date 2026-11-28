# uai-accordion-header



<!-- Auto Generated Below -->


## Overview

Heading of a uai-accordion. The toggle (leading, title and default slot) is the only element with role="button":
click, Enter or Space toggle the item. The actions slot sits outside it, so its buttons are never nested
interactive content. Use one per accordion, before the body; pair it with accordionTitle; avoid more than two actions.

## Properties

| Property         | Attribute         | Description                                                                                                                                                                                                    | Type                    | Default      |
| ---------------- | ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- | ------------ |
| `accordionTitle` | `accordion-title` | Title of the section, on one line with ellipsis. Use a short name; pair with icon or avatar when it helps scanning; avoid long sentences.                                                                      | `string`                | `null`       |
| `avatarName`     | `avatar-name`     | Avatar name; the avatar takes priority over icon. Use for people or bots; pair with avatarThumb; avoid it together with icon.                                                                                  | `string`                | `null`       |
| `avatarThumb`    | `avatar-thumb`    | Avatar image URL; the avatar takes priority over icon. Use with avatarName as fallback; pair with avatarName; avoid decorative images.                                                                         | `string`                | `null`       |
| `dataTest`       | `data-test`       | Test selector on the header row. Use for automation; pair with semantic queries; avoid styling by it.                                                                                                          | `string`                | `null`       |
| `icon`           | `icon`            | Leading UAI icon name, shown only without avatar. Use to identify the section; pair with accordionTitle; avoid icons without meaning.                                                                          | `string`                | `null`       |
| `iconColor`      | `icon-color`      | Color of the icon and the arrow: 'inherit', a UAI icon color (e.g. content-secondary) or a CSS color. Use the content colors; pair with icon; avoid color as the only meaning.                                 | `string`                | `'inherit'`  |
| `size`           | `size`            | Header size: standard (64 pixels, default) or short (40 pixels, for dense UIs). The body follows it. Use short in inspectors and side panels; pair with size="short" actions; avoid mixing sizes in one group. | `"short" \| "standard"` | `'standard'` |


## Methods

### `close() => Promise<void>`

Closes the owning uai-accordion. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion.

#### Returns

Type: `Promise<void>`



### `open() => Promise<void>`

Opens the owning uai-accordion. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion.

#### Returns

Type: `Promise<void>`



### `toggle() => Promise<void>`

Toggles the owning uai-accordion, which emits uaiToggle. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion.

#### Returns

Type: `Promise<void>`




## Slots

| Slot        | Description                                                                                                                                                                                                                                                                     |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|             | Summary between the title and the arrow, inside the clickable area (caption, content/secondary). Use for short text or status; pair with accordionTitle; avoid buttons and links here (use actions).                                                                            |
| `"actions"` | Item actions (e.g. Copiar JSON), after the summary and before the arrow, outside the clickable area. Use UaiButton or UaiIconButton size="short", at most two, with aria-label when icon-only; pair with a specific label; avoid more than two (use a "more options" dropdown). |


## Shadow Parts

| Part        | Description                                                                                      |
| ----------- | ------------------------------------------------------------------------------------------------ |
| `"actions"` | The container of the actions slot. Hidden when the slot is empty.                                |
| `"arrow"`   | The 32 pixel area of the arrow. Hidden from assistive technology and not focusable.              |
| `"header"`  | The row with the toggle, the actions and the arrow. It has the hover overlay and the focus ring. |
| `"toggle"`  | The role="button" element: leading avatar or icon, title and the default slot.                   |


## Dependencies

### Depends on

- [uai-avatar](../uai-avatar)
- [uai-icon](../uai-icon)

### Graph
```mermaid
graph TD;
  uai-accordion-header --> uai-avatar
  uai-accordion-header --> uai-icon
  uai-avatar --> uai-icon
  style uai-accordion-header fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
