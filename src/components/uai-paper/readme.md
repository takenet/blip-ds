# uai-paper



<!-- Auto Generated Below -->


## Overview

Surface that groups content on the page, with an optional elevation, border and background. Use as the base of
panels and sections; pair with uai-card when the content has a heading, actions or a footer; avoid nesting papers
to build hierarchy.

## Properties

| Property      | Attribute      | Description                                                                        | Type                                                                                                                                | Default       |
| ------------- | -------------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| `bgColor`     | `bg-color`     | Prop for set the background color.                                                 | `"surface-0" \| "surface-1" \| "surface-2" \| "surface-3" \| "surface-4"`                                                           | `'surface-1'` |
| `border`      | `border`       | Prop for set the border of the component.                                          | `boolean`                                                                                                                           | `false`       |
| `borderColor` | `border-color` | Prop for set the border color.                                                     | `"border-1" \| "border-2" \| "delete" \| "error" \| "negative" \| "positive" \| "primary" \| "secondary" \| "success" \| "warning"` | `null`        |
| `dataTest`    | `data-test`    | Data test is the prop to specifically test the component action object.            | `string`                                                                                                                            | `null`        |
| `elevation`   | `elevation`    | Size. Entered as one of the size. Can be one of: 'static', 'primary', 'secondary'; | `"none" \| "primary" \| "secondary" \| "static"`                                                                                    | `'static'`    |
| `height`      | `height`       | Prop for set the height of the component.                                          | `string`                                                                                                                            | `null`        |
| `width`       | `width`        | Prop for set the width of the component.                                           | `string`                                                                                                                            | `null`        |


## Slots

| Slot | Description             |
| ---- | ----------------------- |
|      | Content of the surface. |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
