# uai-table



<!-- Auto Generated Below -->


## Overview

Container of a data table. Use it with UaiTableHeader, UaiTableBody, UaiTableRow, UaiTableTh and UaiTableCell;
pair with UaiThemeProvider, toolbar controls (search/filter) in the `toolbar` slot and UaiPagination in the `footer` slot;
avoid using it for page layout.

## Properties

| Property  | Attribute | Description                                                                                                                                                               | Type                   | Default     |
| --------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- | ----------- |
| `columns` | `columns` | Column widths as a CSS grid-template-columns value, shared by every row. Use to align header and rows, such as "auto repeat(4, 1fr) auto"; avoid sizing cells one by one. | `string`               | `null`      |
| `label`   | `label`   | Accessible name of the table. Use a short description of the data; pair with a visible title; avoid repeating the column names.                                           | `string`               | `null`      |
| `size`    | `size`    | Row density shared by every data row inside the table: default or large. Use large for taller content; avoid mixing sizes within the same table.                          | `"default" \| "large"` | `'default'` |


## Slots

| Slot        | Description                                                |
| ----------- | ---------------------------------------------------------- |
|             | UaiTableHeader and UaiTableBody.                           |
| `"footer"`  | Optional bottom footer such as UaiPagination.              |
| `"toolbar"` | Optional top toolbar with search input and filter actions. |


## Shadow Parts

| Part        | Description                                                     |
| ----------- | --------------------------------------------------------------- |
| `"footer"`  | The footer wrapper below the scrollable table area.             |
| `"scroll"`  | The horizontally scrollable wrapper around the header and rows. |
| `"toolbar"` | The toolbar wrapper above the scrollable table area.            |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
