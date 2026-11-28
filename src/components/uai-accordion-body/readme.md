# uai-accordion-body



<!-- Auto Generated Below -->


## Overview

Content of a uai-accordion, shown while the item is open. Its height follows the content, also when the content
changes while open, and its padding follows the size of the header. Use one per accordion, after the header; pair it with uai-accordion-header; avoid fixed heights.

## Properties

| Property   | Attribute   | Description                                                                                            | Type     | Default |
| ---------- | ----------- | ------------------------------------------------------------------------------------------------------ | -------- | ------- |
| `dataTest` | `data-test` | Test selector on the content box. Use for automation; pair with semantic queries; avoid styling by it. | `string` | `null`  |


## Methods

### `close() => Promise<void>`

Closes the owning uai-accordion. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion.

#### Returns

Type: `Promise<void>`



### `divisor(value: boolean) => Promise<void>`

Shows or hides the line below the item. Set by uai-accordion from its divisor; use the accordion or group divisor instead; avoid calling it directly.

#### Parameters

| Name    | Type      | Description |
| ------- | --------- | ----------- |
| `value` | `boolean` |             |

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

| Slot | Description                                                                                           |
| ---- | ----------------------------------------------------------------------------------------------------- |
|      | Section content. Use any content; pair it with the header title; avoid another accordion header here. |


## Shadow Parts

| Part        | Description                          |
| ----------- | ------------------------------------ |
| `"body"`    | The animated wrapper of the content. |
| `"content"` | The padded box around the slot.      |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
