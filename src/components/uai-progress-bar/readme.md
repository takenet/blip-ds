# uai-progress-bar



<!-- Auto Generated Below -->


## Overview

Horizontal progress indicator with safe bounds and accessible `progressbar` semantics.
Single visual defined by the UAI Figma: `sizing/2xs` track on `surface/background` with an `accent/ai-start` fill.
Use to communicate completion percentages or quota usage; pair with `text` or `aria-label` so screen readers announce what is progressing;
avoid using it to communicate critical status without accompanying text.

## Properties

| Property         | Attribute         | Description                                                                                                                                                                                                                     | Type     | Default     |
| ---------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ----------- |
| `ariaLabel`      | `aria-label`      | Accessible name forwarded to the `progressbar` element when no visible `text` is used. Use when `text` is omitted; pair with `percent`; avoid duplicating visible `text`.                                                       | `string` | `null`      |
| `ariaLabelledby` | `aria-labelledby` | External element ID(s) whose text is resolved as the accessible name of the `progressbar`. Use when an external heading or label describes the bar; pair with valid IDs in the light DOM; avoid pointing to hidden empty nodes. | `string` | `null`      |
| `color`          | `color`           | <span style="color:red">**[DEPRECATED]**</span> UAI Progress Bar uses a single semantic fill (`accent/ai-start`) defined in Figma; communicate status with `text` or `uai-badge` instead.<br/><br/>                             | `string` | `undefined` |
| `dataTest`       | `data-test`       | Selector attribute applied to the `progressbar` element for automated tests. Use in automated test suites; pair with `role="progressbar"` queries; avoid styling by this attribute.                                             | `string` | `null`      |
| `percent`        | `percent`         | Completion percentage clamped safely between 0 and 100 (`NaN` is treated as 0). Use numeric progress values from 0 to 100; pair with `text` or `aria-label`; avoid passing unnormalized counts.                                 | `number` | `0`         |
| `size`           | `size`            | <span style="color:red">**[DEPRECATED]**</span> UAI Progress Bar has a single height (`sizing/2xs`) defined in Figma; this prop has no effect.<br/><br/>                                                                        | `string` | `undefined` |
| `text`           | `text`            | Optional descriptive label rendered alongside the progress bar. Use a short phrase such as `"64% concluído"`; pair with `percent`; avoid long explanations.                                                                     | `string` | `''`        |


## Shadow Parts

| Part      | Description                                       |
| --------- | ------------------------------------------------- |
| `"fill"`  | The filled portion representing current progress. |
| `"track"` | The background track of the progress bar.         |


## Dependencies

### Used by

 - [uai-upload](../uai-upload)

### Graph
```mermaid
graph TD;
  uai-upload --> uai-progress-bar
  style uai-progress-bar fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
