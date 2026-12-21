# uai-typo



<!-- Auto Generated Below -->


## Overview

Text with the UAI type scale. variant and bold are the Figma text styles (heading/lg/semibold is variant="heading-lg" bold="semibold");
tag sets the HTML element, so use h1-h6 for titles. Default: body-base, regular, <p>. Wrap the app in UaiThemeProvider.

## Properties

| Property        | Attribute        | Description                                                                                                                                                                                                                                                                                                                                                   | Type                                                                                                                                                                                                                     | Default       |
| --------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------- |
| `bold`          | `bold`           | Font weight. Can be one of: 'regular', 'medium', 'semibold', 'bold'.                                                                                                                                                                                                                                                                                          | `"bold" \| "medium" \| "regular" \| "semibold"`                                                                                                                                                                          | `'regular'`   |
| `dataTest`      | `data-test`      | Data test is the prop to specifically test the component action object.                                                                                                                                                                                                                                                                                       | `string`                                                                                                                                                                                                                 | `null`        |
| `italic`        | `italic`         | Adds font style italic.                                                                                                                                                                                                                                                                                                                                       | `boolean`                                                                                                                                                                                                                | `false`       |
| `letterSpacing` | `letter-spacing` | Letter spacing. 'expanded' matches the spaced body text style.                                                                                                                                                                                                                                                                                                | `"expanded" \| "normal"`                                                                                                                                                                                                 | `'normal'`    |
| `lineHeight`    | `line-height`    | <span style="color:red">**[DEPRECATED]**</span> The line height comes from the variant. This prop has no effect.<br/><br/>                                                                                                                                                                                                                                    | `"double" \| "none" \| "plus" \| "simple" \| "small"`                                                                                                                                                                    | `undefined`   |
| `margin`        | `margin`         | If true, adds the default bottom margin to display and heading variants.                                                                                                                                                                                                                                                                                      | `boolean`                                                                                                                                                                                                                | `true`        |
| `noWrap`        | `no-wrap`        | Keeps the text on one line and truncates it with an ellipsis.                                                                                                                                                                                                                                                                                                 | `boolean`                                                                                                                                                                                                                | `false`       |
| `paragraph`     | `paragraph`      | Adds a bottom margin for paragraphs.                                                                                                                                                                                                                                                                                                                          | `boolean`                                                                                                                                                                                                                | `false`       |
| `tag`           | `tag`            | Element tag. Use it to give the text the right semantics.                                                                                                                                                                                                                                                                                                     | `"h1" \| "h2" \| "h3" \| "h4" \| "h5" \| "h6" \| "p" \| "span"`                                                                                                                                                          | `'p'`         |
| `variant`       | `variant`        | Text style role from the UAI typography scale. Can be one of: 'display', 'heading-xl', 'heading-lg', 'heading-md', 'title-lg', 'title-md', 'title-sm', 'title', 'body-lg', 'body-base', 'body-sm', 'caption', 'overline', 'code-caption', 'code-body-sm'. The code variants use the mono font with ligatures off, for JSON, ids, log lines and code snippets. | `"body-base" \| "body-lg" \| "body-sm" \| "caption" \| "code-body-sm" \| "code-caption" \| "display" \| "heading-lg" \| "heading-md" \| "heading-xl" \| "overline" \| "title" \| "title-lg" \| "title-md" \| "title-sm"` | `'body-base'` |


## Slots

| Slot | Description   |
| ---- | ------------- |
|      | Text content. |


## Shadow Parts

| Part               | Description       |
| ------------------ | ----------------- |
| `"uai-typo__text"` | The text element. |


## Dependencies

### Used by

 - [uai-autocomplete](../uai-autocomplete)
 - [uai-badge](../uai-badge)
 - [uai-banner](../uai-banner)
 - [uai-breadcrumb](../uai-breadcrumb)
 - [uai-button](../uai-button)
 - [uai-card-subtitle](../uai-card-subtitle)
 - [uai-card-title](../uai-card-title)
 - [uai-chip-tag](../uai-chip-tag)
 - [uai-datepicker](../uai-datepicker)
 - [uai-dialog](../uai-dialog)
 - [uai-empty-state](../uai-empty-state)
 - [uai-input](../uai-input)
 - [uai-input-chips](../uai-input-chips)
 - [uai-input-date](../uai-input-date)
 - [uai-input-editable](../uai-input-editable)
 - [uai-input-password](../uai-input-password)
 - [uai-input-phone](../uai-input-phone)
 - [uai-input-time](../uai-input-time)
 - [uai-list-item](../uai-list-item)
 - [uai-modal](../uai-modal)
 - [uai-nav-tree](../uai-nav-tree)
 - [uai-nav-tree-item](../uai-nav-tree)
 - [uai-page-header](../uai-page-header)
 - [uai-pagination](../uai-pagination)
 - [uai-rich-text](../uai-rich-text)
 - [uai-select](../uai-select)
 - [uai-select-chips](../uai-select-chips)
 - [uai-step](../uai-step)
 - [uai-tab-group](../uai-tab-group)
 - [uai-table-cell](../uai-table-cell)
 - [uai-table-th](../uai-table-th)
 - [uai-textarea](../uai-textarea)
 - [uai-toast](../uai-toast)
 - [uai-tooltip](../uai-tooltip)
 - [uai-upload](../uai-upload)

### Graph
```mermaid
graph TD;
  uai-autocomplete --> uai-typo
  uai-badge --> uai-typo
  uai-banner --> uai-typo
  uai-breadcrumb --> uai-typo
  uai-button --> uai-typo
  uai-card-subtitle --> uai-typo
  uai-card-title --> uai-typo
  uai-chip-tag --> uai-typo
  uai-datepicker --> uai-typo
  uai-dialog --> uai-typo
  uai-empty-state --> uai-typo
  uai-input --> uai-typo
  uai-input-chips --> uai-typo
  uai-input-date --> uai-typo
  uai-input-editable --> uai-typo
  uai-input-password --> uai-typo
  uai-input-phone --> uai-typo
  uai-input-time --> uai-typo
  uai-list-item --> uai-typo
  uai-modal --> uai-typo
  uai-nav-tree --> uai-typo
  uai-nav-tree-item --> uai-typo
  uai-page-header --> uai-typo
  uai-pagination --> uai-typo
  uai-rich-text --> uai-typo
  uai-select --> uai-typo
  uai-select-chips --> uai-typo
  uai-step --> uai-typo
  uai-tab-group --> uai-typo
  uai-table-cell --> uai-typo
  uai-table-th --> uai-typo
  uai-textarea --> uai-typo
  uai-toast --> uai-typo
  uai-tooltip --> uai-typo
  uai-upload --> uai-typo
  style uai-typo fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
