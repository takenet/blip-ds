# uai-tooltip



<!-- Auto Generated Below -->


## Overview

Short supplementary text shown on hover or keyboard focus of the wrapped element.
Use for brief hints; pair with UaiThemeProvider; avoid essential information or interactive content.

The tip opens in the top layer (Popover API; `position: fixed` where it is missing), in a layer laid over the
wrapped element, so a container that scrolls or clips (`overflow`) around it does not cut it.

The trigger in the slot (each slotted element or its first focusable descendant, without looking into the light DOM of
another component) is described by the tooltip text: the component keeps a hidden copy of the text in its light DOM
and adds its id to the trigger's `aria-describedby` (an id does not cross a shadow root). When the trigger is a
component (a uai-button), the element that gets the focus inside its shadow root gets the description through
`ariaDescribedByElements`. Other elements that get the focus in the slot are not described.

## Properties

| Property      | Attribute      | Description                                                                                                                                  | Type                                                                                                                                                                                                 | Default         |
| ------------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| `dataTest`    | `data-test`    | Test selector on the trigger wrapper. Use for automation; pair with semantic queries. Avoid styling by it.                                   | `string`                                                                                                                                                                                             | `null`          |
| `disabled`    | `disabled`     | Prevents the tooltip from showing. Use when the wrapped element is unavailable; pair with explanatory text elsewhere.                        | `boolean`                                                                                                                                                                                            | `false`         |
| `maxWidth`    | `max-width`    | Maximum tooltip width as a CSS length. Defaults to the width/tooltip token; use for long text; avoid widths narrower than the content needs. | `string`                                                                                                                                                                                             | `null`          |
| `position`    | `position`     | Placement relative to the wrapped element. Use the side with free space; avoid covering related content.                                     | `"bottom-center" \| "bottom-left" \| "bottom-right" \| "left-bottom" \| "left-center" \| "left-top" \| "right-bottom" \| "right-center" \| "right-top" \| "top-center" \| "top-left" \| "top-right"` | `'left-center'` |
| `tooltipText` | `tooltip-text` | Tooltip text; <br> breaks the line. Use short hints; pair with the wrapped element; avoid essential information.                             | `string`                                                                                                                                                                                             | `'Tooltip'`     |


## Methods

### `invisible() => Promise<void>`

Hides the tooltip. Use for imperative control; pair with visible. Avoid leaving it open after the task ends.

#### Returns

Type: `Promise<void>`



### `visible() => Promise<void>`

Shows the tooltip. Use for imperative control; pair with invisible. Avoid calling it while disabled.

#### Returns

Type: `Promise<void>`




## Slots

| Slot | Description                            |
| ---- | -------------------------------------- |
|      | The element that triggers the tooltip. |


## Shadow Parts

| Part    | Description                     |
| ------- | ------------------------------- |
| `"tip"` | The floating tooltip container. |


## Dependencies

### Used by

 - [uai-list-item](../uai-list-item)
 - [uai-nav-tree](../uai-nav-tree)
 - [uai-nav-tree-item](../uai-nav-tree)
 - [uai-rich-text](../uai-rich-text)

### Depends on

- [uai-typo](../uai-typo)

### Graph
```mermaid
graph TD;
  uai-tooltip --> uai-typo
  uai-list-item --> uai-tooltip
  uai-nav-tree --> uai-tooltip
  uai-nav-tree-item --> uai-tooltip
  uai-rich-text --> uai-tooltip
  style uai-tooltip fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
