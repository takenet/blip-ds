# uai-illustration



<!-- Auto Generated Below -->


## Overview

Vector illustration loaded from the versioned blip-tokens catalog.
Use: empty states, onboarding, and image fallbacks.
Pair: UaiEmptyState, UaiImage, and UaiTypo.
Avoid: small UI actions or icons (use UaiIcon instead).

## Properties

| Property   | Attribute   | Description                                                                                                                                                                                                                                        | Type                                                                                                                                                    | Default     |
| ---------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| `alt`      | `alt`       | Alternative text describing the illustration for assistive technologies. Use: provide concise alt text when the illustration conveys meaning. Pair: role="img" on the host element. Avoid: redundant descriptions already stated by adjacent text. | `string`                                                                                                                                                | `undefined` |
| `dataTest` | `data-test` | Value forwarded to the data-test attribute for automated testing. Use: target the rendered image or placeholder in integration tests. Pair: testing selectors. Avoid: styling hooks or user-facing identifiers.                                    | `string`                                                                                                                                                | `null`      |
| `name`     | `name`      | Illustration asset name in the blip-tokens catalog. Use: pass the asset name without extension or prefix. Pair: type prop. Avoid: passing raw URLs or file extensions.                                                                             | `string`                                                                                                                                                | `undefined` |
| `type`     | `type`      | Category of the illustration in the blip-tokens catalog. Use: match the illustration group ('default', 'empty-states', 'screens', 'spots', 'brand', etc.). Pair: name prop. Avoid: passing unsupported category names.                             | `"blip-outline" \| "blip-solid" \| "brand" \| "default" \| "empty-states" \| "logo-integration" \| "screens" \| "segmented" \| "smartphone" \| "spots"` | `'default'` |


## Shadow Parts

| Part            | Description                                                              |
| --------------- | ------------------------------------------------------------------------ |
| `"image"`       | The rendered illustration img element.                                   |
| `"placeholder"` | The fallback placeholder element shown when no illustration is resolved. |


## Dependencies

### Used by

 - [uai-image](../uai-image)

### Graph
```mermaid
graph TD;
  uai-image --> uai-illustration
  style uai-illustration fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
