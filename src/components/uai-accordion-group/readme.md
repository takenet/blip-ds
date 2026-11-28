# uai-accordion-group



<!-- Auto Generated Below -->


## Overview

Stack of uai-accordion items that share the collapse rule and the divisor. Use it for two or more related
sections; pair it with uai-accordion items; avoid nesting groups inside items.

Its items are the uai-accordion elements whose closest group is this one, with no other accordion between them.

## Properties

| Property   | Attribute  | Description                                                                                                                                                                                     | Type                     | Default    |
| ---------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ---------- |
| `collapse` | `collapse` | single: opening an item closes the others; multiple: each item is independent. Use single for long sections; pair multiple with openAll and closeAll; avoid single when users compare sections. | `"multiple" \| "single"` | `'single'` |
| `divisor`  | `divisor`  | Default line below every item. Use to separate stacked items; pair with the item divisor attribute, which overrides it; avoid turning it off without other separation.                          | `boolean`                | `true`     |


## Events

| Event                  | Description                                                                                                                                                   | Type                |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| `uaiAccordionCloseAll` | Emitted when closeAll() is called. Use to sync controls outside the group; pair with closeAll; avoid expecting it when a single group closes the other items. | `CustomEvent<void>` |
| `uaiAccordionOpenAll`  | Emitted when openAll() is called. Use to sync controls outside the group; pair with openAll; avoid opening items from the handler.                            | `CustomEvent<void>` |


## Methods

### `closeAll(actNumber?: number) => Promise<void>`

Closes every item; in single, skips the item at actNumber. Use for a "close all" control; pair with uaiAccordionCloseAll; avoid it to close one item (use its close()).

#### Parameters

| Name        | Type     | Description |
| ----------- | -------- | ----------- |
| `actNumber` | `number` |             |

#### Returns

Type: `Promise<void>`



### `openAll(actNumber?: number) => Promise<void>`

Opens every item, also in single; in single, skips the item at actNumber. Use for an "open all" control; pair with uaiAccordionOpenAll; avoid it in long groups.

#### Parameters

| Name        | Type     | Description |
| ----------- | -------- | ----------- |
| `actNumber` | `number` |             |

#### Returns

Type: `Promise<void>`




## Slots

| Slot | Description                                                                                                         |
| ---- | ------------------------------------------------------------------------------------------------------------------- |
|      | uai-accordion items. Use only accordions here; pair each with a header and a body; avoid other interactive content. |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
