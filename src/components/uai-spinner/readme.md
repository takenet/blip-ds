# uai-spinner

<!-- Auto Generated Below -->


## Overview

Loading indicator for a wait of unknown length. Replaces bds-loading-spinner with the same props, drawn in SVG
with UAI tokens. Use it inline next to a text, inside a button or badge, or centered in an area that is loading;
pair it with a visible text when the wait is long; avoid it for a known progress (use uai-progress-bar) unless the
percentage is a text beside it, as in uai-upload, or for the layout of content that is loading (use uai-skeleton).

## Properties

| Property     | Attribute    | Description                                                                                                                                                                                                                                                                                                                                                                                                   | Type                                                                      | Default      |
| ------------ | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------ |
| `color`      | `color`      | Color: 'main' (content/primary, default), 'light' (action/primary/foreground, on a primary action), 'content' (content/inverse, on surface/inverse), 'positive' (feedback/success), 'negative' (feedback/error) or 'current' (the text color around it). Use 'current' inside buttons, badges and links; pair the others with the surface they name; avoid status colors without a text that says the status. | `"content" \| "current" \| "light" \| "main" \| "negative" \| "positive"` | `'main'`     |
| `dataTest`   | `data-test`  | Value of the data-test attribute of the status element. Use in automated tests; avoid styling by it.                                                                                                                                                                                                                                                                                                          | `string`                                                                  | `null`       |
| `decorative` | `decorative` | If true, the spinner is hidden from screen readers (no status role and no label). Use it when the parent already says it is loading, such as a button with aria-busy or a visible "Salvando" text; avoid it when the spinner is the only sign of the wait.                                                                                                                                                    | `boolean`                                                                 | `false`      |
| `label`      | `label`      | Accessible name announced by screen readers. Defaults to "Carregando", "Loading" or "Cargando" by language. Use what is loading ("Carregando pedidos"); pair with language; avoid it with decorative.                                                                                                                                                                                                         | `string`                                                                  | `undefined`  |
| `language`   | `language`   | Language of the default label: 'pt_BR' (default), 'en_US' or 'es_ES'. Use the language of the interface; pair with label to change the text; avoid other values, which fall back to 'pt_BR'.                                                                                                                                                                                                                  | `"en_US" \| "es_ES" \| "pt_BR"`                                           | `'pt_BR'`    |
| `shape`      | `shape`      | Drawing: 'lines' (default, twelve strokes that fade behind the leading one) or 'ring' (an arc, the bds-loading-spinner look). Use 'ring' inside buttons and where a component already shows rings; pair 'ring' with --uai-spinner-track to show the full circle; avoid mixing both drawings on the same screen.                                                                                               | `"lines" \| "ring"`                                                       | `'lines'`    |
| `size`       | `size`       | Size: 'extra-small' (sizing/sm), 'small' (sizing/xl) or 'standard' (sizing/4xl, default, as in bds-loading-spinner). Use 'extra-small' inline with text and in controls, 'standard' for an area that is loading; pair with --uai-spinner-size to follow the size of an icon; avoid other values, which fall back to 'standard'.                                                                               | `"extra-small" \| "small" \| "standard"`                                  | `'standard'` |
| `variant`    | `variant`    | <span style="color:red">**[DEPRECATED]**</span> Kept from bds-loading-spinner, where it never changed the drawing. Use color.<br/><br/>                                                                                                                                                                                                                                                                       | `"delete" \| "ghost" \| "primary" \| "secondary" \| "tertiary"`           | `'primary'`  |


## Shadow Parts

| Part        | Description                                                         |
| ----------- | ------------------------------------------------------------------- |
| `"spinner"` | The status element that holds the drawing and the accessible label. |


## CSS Custom Properties

| Name                  | Description                                                                                      |
| --------------------- | ------------------------------------------------------------------------------------------------ |
| `--uai-spinner-size`  | Width and height of the spinner. Defaults to the size prop (sizing/sm, sizing/xl or sizing/4xl). |
| `--uai-spinner-track` | Color of the full circle behind the arc with shape="ring". Defaults to transparent.              |


## Dependencies

### Used by

 - [uai-action-bar](../uai-action-bar)
 - [uai-button](../uai-button)
 - [uai-icon-button](../uai-icon-button)
 - [uai-nav-tree](../uai-nav-tree)
 - [uai-nav-tree-item](../uai-nav-tree)
 - [uai-upload](../uai-upload)

### Graph
```mermaid
graph TD;
  uai-action-bar --> uai-spinner
  uai-button --> uai-spinner
  uai-icon-button --> uai-spinner
  uai-nav-tree --> uai-spinner
  uai-nav-tree-item --> uai-spinner
  uai-upload --> uai-spinner
  style uai-spinner fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
