# uai-icon

<!-- Auto Generated Below -->


## Overview

Interface icon from the UAI icon font of blip-tokens. Use it for icons in UAI screens and inside UAI components.
Sizes keep the bds-icon names: x-small is `sizing/sm`, small is `sizing/md` and medium (default) is `sizing/lg`.
Without `color`, the icon takes the text color around it, so it matches the label next to it.
The icon registers the font of its own blip-tokens release (see uai-icon-font.ts), so different releases on the same
page never mix glyphs. Loading the global font (`import 'blip-tokens/uai-icons/css';`) is only a fallback for browsers
without the FontFace API.

## Properties

| Property    | Attribute    | Description                                                                                                                                                                                                                                                                     | Type                                                                                                                                                                                       | Default     |
| ----------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| `ariaLabel` | `aria-label` | Accessible name, written on the host (`role="img"`) also when set as a property. Use it when the icon conveys meaning on its own; pair with an icon that is not next to the same text. Avoid it on decorative icons: without it (or blank), the icon gets `aria-hidden="true"`. | `string`                                                                                                                                                                                   | `null`      |
| `color`     | `color`      | Icon color, as a UAI color token: content-primary, content-secondary, content-disabled, content-inverse, content-link, feedback-info, feedback-success, feedback-warning or feedback-error. Without it, the icon uses the surrounding text color.                               | `"content-disabled" \| "content-inverse" \| "content-link" \| "content-primary" \| "content-secondary" \| "feedback-error" \| "feedback-info" \| "feedback-success" \| "feedback-warning"` | `undefined` |
| `dataTest`  | `data-test`  | Data test is the prop to specifically test the component action object.                                                                                                                                                                                                         | `string`                                                                                                                                                                                   | `null`      |
| `name`      | `name`       | Icon name, as in the Figma icon library without the theme prefix. For example "info" or "arrow-right".                                                                                                                                                                          | `string`                                                                                                                                                                                   | `undefined` |
| `size`      | `size`       | Icon size: 'x-small' (`sizing/sm`), 'small' (`sizing/md`) or 'medium' (`sizing/lg`, default).                                                                                                                                                                                   | `"medium" \| "small" \| "x-small"`                                                                                                                                                         | `'medium'`  |
| `theme`     | `theme`      | Icon style: 'outline' (default) or 'solid'.                                                                                                                                                                                                                                     | `"outline" \| "solid"`                                                                                                                                                                     | `'outline'` |


## Shadow Parts

| Part      | Description                                   |
| --------- | --------------------------------------------- |
| `"glyph"` | The element that renders the icon font glyph. |


## CSS Custom Properties

| Name              | Description                                                                                              |
| ----------------- | -------------------------------------------------------------------------------------------------------- |
| `--uai-icon-size` | Overrides the icon size. Components that embed uai-icon (like uai-button) set it to their own icon size. |


## Dependencies

### Used by

 - [uai-accordion-header](../uai-accordion-header)
 - [uai-action-bar](../uai-action-bar)
 - [uai-autocomplete](../uai-autocomplete)
 - [uai-avatar](../uai-avatar)
 - [uai-badge](../uai-badge)
 - [uai-banner](../uai-banner)
 - [uai-breadcrumb](../uai-breadcrumb)
 - [uai-button](../uai-button)
 - [uai-chip-tag](../uai-chip-tag)
 - [uai-datepicker](../uai-datepicker)
 - [uai-dialog](../uai-dialog)
 - [uai-empty-state](../uai-empty-state)
 - [uai-filter-bar](../uai-filter-bar)
 - [uai-grid](../uai-grid)
 - [uai-icon-box](../uai-icon-box)
 - [uai-icon-button](../uai-icon-button)
 - [uai-input](../uai-input)
 - [uai-input-chips](../uai-input-chips)
 - [uai-input-date](../uai-input-date)
 - [uai-input-editable](../uai-input-editable)
 - [uai-input-password](../uai-input-password)
 - [uai-input-phone](../uai-input-phone)
 - [uai-input-time](../uai-input-time)
 - [uai-list-item](../uai-list-item)
 - [uai-modal](../uai-modal)
 - [uai-modal-close-button](../uai-modal-close-button)
 - [uai-nav-tree](../uai-nav-tree)
 - [uai-nav-tree-item](../uai-nav-tree)
 - [uai-select](../uai-select)
 - [uai-select-chips](../uai-select-chips)
 - [uai-step](../uai-step)
 - [uai-tab-group](../uai-tab-group)
 - [uai-table-th](../uai-table-th)
 - [uai-textarea](../uai-textarea)
 - [uai-toast](../uai-toast)
 - [uai-upload](../uai-upload)

### Graph
```mermaid
graph TD;
  uai-accordion-header --> uai-icon
  uai-action-bar --> uai-icon
  uai-autocomplete --> uai-icon
  uai-avatar --> uai-icon
  uai-badge --> uai-icon
  uai-banner --> uai-icon
  uai-breadcrumb --> uai-icon
  uai-button --> uai-icon
  uai-chip-tag --> uai-icon
  uai-datepicker --> uai-icon
  uai-dialog --> uai-icon
  uai-empty-state --> uai-icon
  uai-filter-bar --> uai-icon
  uai-grid --> uai-icon
  uai-icon-box --> uai-icon
  uai-icon-button --> uai-icon
  uai-input --> uai-icon
  uai-input-chips --> uai-icon
  uai-input-date --> uai-icon
  uai-input-editable --> uai-icon
  uai-input-password --> uai-icon
  uai-input-phone --> uai-icon
  uai-input-time --> uai-icon
  uai-list-item --> uai-icon
  uai-modal --> uai-icon
  uai-modal-close-button --> uai-icon
  uai-nav-tree --> uai-icon
  uai-nav-tree-item --> uai-icon
  uai-select --> uai-icon
  uai-select-chips --> uai-icon
  uai-step --> uai-icon
  uai-tab-group --> uai-icon
  uai-table-th --> uai-icon
  uai-textarea --> uai-icon
  uai-toast --> uai-icon
  uai-upload --> uai-icon
  style uai-icon fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
