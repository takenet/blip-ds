# uai-image



<!-- Auto Generated Below -->


## Overview

Responsive image component with automatic loading skeleton (UaiSkeleton) and fallback illustration (UaiIllustration).
Use: media previews, cards, and hero banners that need resilient loading and error states.
Pair: UaiCard, UaiGrid, UaiSkeleton, and UaiIllustration.
Avoid: small UI icons or brand marks (use UaiIcon or UaiLogo instead).

## Properties

| Property     | Attribute    | Description                                                                                                                                                                                                               | Type                                                       | Default     |
| ------------ | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | ----------- |
| `alt`        | `alt`        | Alternative text describing the image for screen readers. Use: provide meaningful alt text for informative images, or empty string when decorative. Pair: src prop. Avoid: omitting alt on informative media.             | `string`                                                   | `undefined` |
| `brightness` | `brightness` | CSS brightness multiplier applied to the rendered image. Use: values like 0.8 or 1.2 to adjust media contrast. Pair: overlay text placed over images. Avoid: extreme values that wash out the image.                      | `number`                                                   | `undefined` |
| `dataTest`   | `data-test`  | Value forwarded to the data-test attribute for automated testing. Use: target the rendered image or fallback in integration tests. Pair: testing selectors. Avoid: styling hooks or user-facing identifiers.              | `string`                                                   | `null`      |
| `height`     | `height`     | Height applied to the host element. Use: pass a CSS dimension or token (e.g. 'var(--uai-width-menu)', '100%'). Pair: width and objectFit props. Avoid: collapsing height to zero when showing loading or fallback states. | `string`                                                   | `undefined` |
| `objectFit`  | `object-fit` | Controls how the image fits inside its container. Use: 'cover' (default) for cropped fills, 'contain' to preserve full framing. Pair: width and height props. Avoid: 'fill' when aspect ratio distortion is undesirable.  | `"contain" \| "cover" \| "fill" \| "none" \| "scale-down"` | `'cover'`   |
| `src`        | `src`        | URL of the main image to render. Use: provide an absolute or relative image URL. Pair: alt prop for accessibility. Avoid: passing empty strings when an image is expected (triggers empty fallback).                      | `string`                                                   | `undefined` |
| `width`      | `width`      | Width applied to the host element. Use: pass a CSS dimension or token (e.g. 'var(--uai-width-panel)', '100%'). Pair: height and objectFit props. Avoid: unvalidated arbitrary units.                                      | `string`                                                   | `undefined` |


## Methods

### `loadImage() => Promise<void>`

Resets loading and error states and reloads the current src.
Use: retry image loading after transient network errors.
Pair: src prop.
Avoid: calling in tight loops on permanently broken URLs.

#### Returns

Type: `Promise<void>`




## Shadow Parts

| Part         | Description                                                     |
| ------------ | --------------------------------------------------------------- |
| `"fallback"` | The UaiIllustration shown when src is missing or fails to load. |
| `"image"`    | The rendered native img element.                                |
| `"skeleton"` | The UaiSkeleton placeholder shown while loading.                |


## Dependencies

### Depends on

- [uai-skeleton](../uai-skeleton)
- [uai-illustration](../uai-illustration)

### Graph
```mermaid
graph TD;
  uai-image --> uai-skeleton
  uai-image --> uai-illustration
  style uai-image fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
