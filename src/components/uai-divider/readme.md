# uai-divider



<!-- Auto Generated Below -->


## Overview

Visual separator between content sections using semantic UAI border tokens.
Preserves the bds-divider orientation and styleType contract. Wrap the app in UaiThemeProvider.

## Properties

| Property      | Attribute     | Description                                                              | Type                              | Default        |
| ------------- | ------------- | ------------------------------------------------------------------------ | --------------------------------- | -------------- |
| `dataTest`    | `data-test`   | Test selector applied to the separator line.                             | `string`                          | `null`         |
| `decorative`  | `decorative`  | Marks the separator as purely decorative (aria-hidden="true") when true. | `boolean`                         | `true`         |
| `orientation` | `orientation` | Separator direction: 'horizontal' (default) or 'vertical'.               | `"horizontal" \| "vertical"`      | `'horizontal'` |
| `styleType`   | `style-type`  | Line style: 'solid' (default), 'dashed' or 'dotted'.                     | `"dashed" \| "dotted" \| "solid"` | `'solid'`      |


## Shadow Parts

| Part     | Description                     |
| -------- | ------------------------------- |
| `"line"` | The semantic separator element. |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
