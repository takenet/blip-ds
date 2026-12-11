# uai-slider



<!-- Auto Generated Below -->


## Overview

Horizontal slider control for selecting a single value or a numeric range.

## Properties

| Property      | Attribute      | Description                                                                                                                                                                                                                                                                                                                                                                        | Type                               | Default     |
| ------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- | ----------- |
| `ariaLabel`   | `aria-label`   | Accessible name for the slider when no visible headerLabel is provided. Use a descriptive label identifying the controlled value for screen readers. Pair with native form semantics when showHeader is false. Avoid leaving the slider without either headerLabel or ariaLabel.                                                                                                   | `string`                           | `null`      |
| `dataMarkers` | `data-markers` | Custom discrete step definitions as an array or JSON string of StepOption items. Use when steps map to named tiers (such as plans or qualitative levels). Pair with markers and label to show each tier name and optional tooltip. Avoid malformed JSON strings.                                                                                                                   | `UaiSliderStepOption[] \| string`  | `undefined` |
| `dataTest`    | `data-test`    | Test selector forwarded as data-test on the primary range input. Use in automated tests to locate the control reliably. Pair with semantic queries whenever possible. Avoid using dataTest for styling hooks.                                                                                                                                                                      | `string`                           | `null`      |
| `disabled`    | `disabled`     | Disables pointer and keyboard interaction and applies disabled styling. Use when the setting cannot be adjusted in the current context. Pair with contextual helper copy explaining why the control is unavailable. Avoid hiding critical current values when disabled.                                                                                                            | `boolean`                          | `false`     |
| `headerLabel` | `header-label` | Visible title shown on the left side of the optional header row. Use a short noun phrase naming the controlled parameter. Pair with showHeader={true}. Avoid omitting an accessible label when showHeader is false.                                                                                                                                                                | `string`                           | `''`        |
| `label`       | `label`        | Displays step labels below the rail. Use with markers or dataMarkers to expose scale endpoints and steps. Pair with concise text or numeric values to prevent wrapping. Avoid long sentences inside step labels.                                                                                                                                                                   | `boolean`                          | `false`     |
| `language`    | `language`     | Language used for built-in accessible labels such as range minimum and maximum suffixes. Use "pt_BR", "en_US", or "es_ES" to match the surrounding application locale. Pair with type="range" or default fallback accessible names. Avoid unsupported locale codes.                                                                                                                | `"en_US" \| "es_ES" \| "pt_BR"`    | `'pt_BR'`   |
| `markers`     | `markers`      | Displays discrete step tick marks below the rail. Use when users benefit from visual anchors along the scale. Pair with step or dataMarkers so tick count stays legible. Avoid enabling on dense scales with dozens of steps.                                                                                                                                                      | `boolean`                          | `false`     |
| `max`         | `max`          | Maximum selectable value of the slider. Use together with min to establish the numeric scale. Pair with step to control precision. Avoid setting max less than or equal to min.                                                                                                                                                                                                    | `number`                           | `100`       |
| `min`         | `min`          | Minimum selectable value of the slider. Use together with max to establish the numeric scale. Pair with step to control precision. Avoid setting min greater than or equal to max.                                                                                                                                                                                                 | `number`                           | `0`         |
| `name`        | `name`         | Form field name applied to the underlying native range input(s). Use when submitting slider values inside an HTML form. Pair with standard form controls. Avoid duplicating names across unrelated sliders in the same form.                                                                                                                                                       | `string`                           | `undefined` |
| `showHeader`  | `show-header`  | Displays a header row with headerLabel and the current formatted value above the rail. Use to keep the setting name and live readout permanently visible. Pair with headerLabel and optional valueText. Avoid duplicating the same label externally when showHeader is active.                                                                                                     | `boolean`                          | `false`     |
| `showTooltip` | `show-tooltip` | Displays a floating value tooltip above the active thumb on hover or focus. Use when users need precise feedback while dragging without a persistent header. Pair with dataMarkers tooltips for qualitative scales. Avoid enabling simultaneously with dense overlays above the rail.                                                                                              | `boolean`                          | `false`     |
| `step`        | `step`         | Step increment between selectable values. Use a positive number for discrete intervals; defaults to 1. Pair with min, max and markers when displaying discrete ticks. Avoid zero or negative values.                                                                                                                                                                               | `number`                           | `1`         |
| `type`        | `type`         | Visual and interaction mode of the slider: "fill" (single thumb with active fill), "range" (two thumbs), or "no-linear" (single thumb without active fill). Use "fill" for progressive quantities, "range" for min/max bounds, and "no-linear" for relative positions. Pair "range" with a [start, end] tuple in value. Avoid using "no-linear" when accumulated progress matters. | `"fill" \| "no-linear" \| "range"` | `'fill'`    |
| `value`       | `value`        | Current value of the slider: a single number for fill/no-linear modes, or a [start, end] tuple for range mode. Use controlled state with uaiChange to synchronize external UI. Pair with type="range" when passing a two-element numeric tuple. Avoid passing values outside [min, max].                                                                                           | `[number, number] \| number`       | `undefined` |
| `valueText`   | `value-text`   | Custom formatted readout shown on the right side of the optional header row. Use when units or formatting (such as currency or percentage) are needed. Pair with showHeader={true}; defaults to the current numeric or option value. Avoid contradicting the actual slider value.                                                                                                  | `string`                           | `undefined` |


## Events

| Event       | Description                                                                                                                                                                                                                                                                                        | Type                                                             |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| `uaiChange` | Emitted whenever the slider value changes via pointer or keyboard interaction. Use to update controlled state; preserves StepOption payloads when dataMarkers or numeric steps match bds-slider behavior. Pair with value for controlled usage. Avoid mutating the emitted detail object in place. | `CustomEvent<UaiSliderStepOption \| [number, number] \| number>` |


## Shadow Parts

| Part        | Description                                                                         |
| ----------- | ----------------------------------------------------------------------------------- |
| `"control"` | Interactive slider track and thumb region.                                          |
| `"header"`  | Optional top row displaying headerLabel and formatted numeric value.                |
| `"labels"`  | Optional row of step labels rendered below the rail.                                |
| `"markers"` | Optional row of discrete step tick marks.                                           |
| `"range"`   | Active fill segment along the rail.                                                 |
| `"root"`    | Outer container wrapping optional header, slider control, markers and labels.       |
| `"thumb"`   | Visual thumb indicator synchronized with the native range input.                    |
| `"tooltip"` | Floating value tooltip rendered above the active thumb when showTooltip is enabled. |
| `"track"`   | Inactive full-width rail.                                                           |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
