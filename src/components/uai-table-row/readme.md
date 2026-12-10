# uai-table-row



<!-- Auto Generated Below -->


## Overview

Table row laid out on the columns of UaiTable. Use it for header, data and bulk-action rows; pair with
UaiTableCell or UaiTableTh; avoid nesting rows.

## Properties

| Property    | Attribute   | Description                                                                                                                                                                                                | Type                   | Default     |
| ----------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- | ----------- |
| `clickable` | `clickable` | Makes the whole row interactive: hover style, keyboard focus and Enter or Space activation. Use for rows that open details; clicks on nested controls (checkbox, buttons) do not trigger uaiRowClick.      | `boolean`              | `false`     |
| `dataTest`  | `data-test` | Test selector on the row. Use for automation; pair with semantic queries. Avoid styling by it.                                                                                                             | `string`               | `null`      |
| `selected`  | `selected`  | Marks the row as selected, sets aria-selected and applies the overlay/selected tint. Use when the row's selection control is checked; pair with that control; avoid using it as the only selection signal. | `boolean`              | `false`     |
| `size`      | `size`      | Row height density: default or large. Use large for taller multi-line content; pair with UaiTable size; avoid mixing sizes in the same table.                                                              | `"default" \| "large"` | `'default'` |
| `variant`   | `variant`   | Row appearance. row is a data or header row; bar is a full-width strip for bulk actions. Use bar above the rows; avoid bar for data.                                                                       | `"bar" \| "row"`       | `'row'`     |


## Events

| Event         | Description                                                                                                                                  | Type                |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| `uaiRowClick` | Emitted when a clickable row is activated by click, Enter or Space outside nested interactive controls (such as checkbox or action buttons). | `CustomEvent<void>` |


## Slots

| Slot | Description                                                              |
| ---- | ------------------------------------------------------------------------ |
|      | UaiTableCell or UaiTableTh elements, or free content in the bar variant. |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
