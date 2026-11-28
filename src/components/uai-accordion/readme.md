# uai-accordion



<!-- Auto Generated Below -->


## Overview

One expandable section: a uai-accordion-header that toggles a uai-accordion-body. Use it alone or inside
uai-accordion-group; pair each item with one header and one body; avoid hiding content the user needs to compare.

The open state lives here. The header and the body only show it: their own methods ask this element.

## Properties

| Property    | Attribute    | Description                                                                                                                                                                                             | Type      | Default |
| ----------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | ------- |
| `divisor`   | `divisor`    | Line below the item. Use to separate stacked items; pair with the group divisor, which is the default inside a group; set the attribute explicitly to override the group.                               | `boolean` | `true`  |
| `startOpen` | `start-open` | Opens the item when it loads. Use for the section the user needs first; pair with collapse="single", where only the first item with startOpen opens; avoid changing it after load, which has no effect. | `boolean` | `false` |


## Events

| Event               | Description                                                                                                                                                                                     | Type                               |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| `uaiAccordionClose` | Emitted whenever the item closes, also when a single group closes it. Use to release content; pair with uaiAccordionOpen; avoid opening other items from the handler.                           | `CustomEvent<void>`                |
| `uaiAccordionOpen`  | Emitted whenever the item opens, startOpen included. Use to load content lazily; pair with uaiAccordionClose; avoid reopening the item from the handler.                                        | `CustomEvent<void>`                |
| `uaiToggle`         | Emitted on every toggle: header click, Enter, Space and toggle(). Use to track the user's choice; pair with uaiAccordionOpen/Close for every change; avoid expecting it from open() or close(). | `CustomEvent<{ value: boolean; }>` |


## Methods

### `close() => Promise<void>`

Closes the item without emitting uaiToggle. Use to collapse a section from code; pair with uaiAccordionClose; avoid it for user toggles.

#### Returns

Type: `Promise<void>`



### `notStart() => Promise<void>`

<span style="color:red">**[DEPRECATED]**</span> Kept for bds-accordion parity; it has no visual effect. Set startOpen instead.<br/><br/>Sets startOpen to false. Kept for bds-accordion parity; it has no visual effect.

#### Returns

Type: `Promise<void>`



### `open() => Promise<void>`

Opens the item without emitting uaiToggle. Use to reveal a section from code; pair with uaiAccordionOpen; avoid it for user toggles.

#### Returns

Type: `Promise<void>`



### `reciveNumber(number: number) => Promise<void>`

<span style="color:red">**[DEPRECATED]**</span> Internal to uai-accordion-group; kept for bds-accordion parity.<br/><br/>Receives the item index from the group. Kept for bds-accordion parity, with its original spelling.

#### Parameters

| Name     | Type     | Description |
| -------- | -------- | ----------- |
| `number` | `number` |             |

#### Returns

Type: `Promise<void>`



### `toggle() => Promise<void>`

Inverts the open state and emits uaiToggle. Use for controls outside the header; pair with uaiToggle; avoid it when the target state is known (use open or close).

#### Returns

Type: `Promise<void>`




## Slots

| Slot | Description                                                                                                             |
| ---- | ----------------------------------------------------------------------------------------------------------------------- |
|      | One uai-accordion-header and one uai-accordion-body. Use them in this order; pair them one to one; avoid other content. |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
