# bds-typo



<!-- Auto Generated Below -->


> **[DEPRECATED]** Use uai-typo with UaiThemeProvider for tokenized typography scale and theme-aware colors.

## Properties

| Property     | Attribute     | Description                                                                                                                              | Type                                                                                   | Default   |
| ------------ | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | --------- |
| `bold`       | `bold`        | Bold. Entered as one of the bold. Can be one of: 'regular', 'semi-bold', 'bold', 'extra-bold';                                           | `"bold" \| "extra-bold" \| "regular" \| "semi-bold"`                                   | `null`    |
| `dataTest`   | `data-test`   | Data test is the prop to specifically test the component action object.                                                                  | `string`                                                                               | `null`    |
| `italic`     | `italic`      | Added font style italic                                                                                                                  | `boolean`                                                                              | `false`   |
| `lineHeight` | `line-height` | Line Height. Entered as one of the line hieght. Can be one of: 'none', 'small', 'simple', 'plus', 'double'                               | `"double" \| "none" \| "plus" \| "simple" \| "small"`                                  | `null`    |
| `margin`     | `margin`      | If true, adds default margin values                                                                                                      | `boolean`                                                                              | `true`    |
| `noWrap`     | `no-wrap`     | Added style no wrap                                                                                                                      | `boolean`                                                                              | `false`   |
| `paragraph`  | `paragraph`   | Tranform text in paragraph                                                                                                               | `boolean`                                                                              | `false`   |
| `tag`        | `tag`         | Define element tag, must be used for acessibilty                                                                                         | `"h1" \| "h2" \| "h3" \| "h4" \| "p" \| "span"`                                        | `'p'`     |
| `variant`    | `variant`     | Variant. Entered as one of the font size variant. Can be one of: 'fs-10' ,'fs-12' ,'fs-14' ,'fs-16' ,'fs-20' ,'fs-24' ,'fs-32' ,'fs-40'; | `"fs-10" \| "fs-12" \| "fs-14" \| "fs-16" \| "fs-20" \| "fs-24" \| "fs-32" \| "fs-40"` | `'fs-16'` |


## Slots

| Slot | Description      |
| ---- | ---------------- |
|      | The default slot |


## Shadow Parts

| Part               | Description |
| ------------------ | ----------- |
| `"bds-typo__text"` |             |


## Dependencies

### Used by

 - [bds-accordion-header](../accordion)
 - [bds-alert-body](../alert/alert-body)
 - [bds-alert-header](../alert/alert-header)
 - [bds-autocomplete](../autocomplete)
 - [bds-avatar](../avatar)
 - [bds-badge](../badge)
 - [bds-breadcrumb](../breadcrumb)
 - [bds-button](../button)
 - [bds-card-color](../card-color)
 - [bds-card-subtitle](../card/card-subtitle)
 - [bds-card-title](../card/card-title)
 - [bds-checkbox](../checkbox)
 - [bds-chip-clickable](../chip-clickable)
 - [bds-chip-selected](../chip-selected)
 - [bds-chip-tag](../chip-tag)
 - [bds-counter-text](../counter-text)
 - [bds-data-table](../table)
 - [bds-datepicker-period](../datepicker/datepicker-period)
 - [bds-datepicker-single](../datepicker/datepicker-single)
 - [bds-expansion-panel-header](../expansion-panel/expansion-panel-header)
 - [bds-input](../input)
 - [bds-input-chips](../input-chips)
 - [bds-input-editable](../input-editable)
 - [bds-input-password](../input-password)
 - [bds-input-phone-number](../input-phone-number)
 - [bds-list-item](../list)
 - [bds-menu-action](../menu/menu-action)
 - [bds-menu-exibition](../menu/menu-exibition)
 - [bds-menu-list-item](../menu-list-item)
 - [bds-menu-separation](../menu/menu-separation)
 - [bds-nav-tree](../nav-tree)
 - [bds-nav-tree-item](../nav-tree)
 - [bds-pagination](../pagination)
 - [bds-progress-bar](../progress-bar)
 - [bds-radio](../radio)
 - [bds-select](../selects/select)
 - [bds-select-chips](../selects/select-chips)
 - [bds-select-option](../select-option)
 - [bds-slider](../slider)
 - [bds-step](../stepper/step)
 - [bds-tab](../tabs/tab (depreciated)/tab)
 - [bds-tab-group](../tabs)
 - [bds-table-cell](../table/table-cell)
 - [bds-table-th](../table/table-header-cell)
 - [bds-test-component](../test-component)
 - [bds-toast](../toast)
 - [bds-tooltip](../tooltip)
 - [bds-upload](../upload)
 - [bds-warning](../warning)

### Graph
```mermaid
graph TD;
  bds-accordion-header --> bds-typo
  bds-alert-body --> bds-typo
  bds-alert-header --> bds-typo
  bds-autocomplete --> bds-typo
  bds-avatar --> bds-typo
  bds-badge --> bds-typo
  bds-breadcrumb --> bds-typo
  bds-button --> bds-typo
  bds-card-color --> bds-typo
  bds-card-subtitle --> bds-typo
  bds-card-title --> bds-typo
  bds-checkbox --> bds-typo
  bds-chip-clickable --> bds-typo
  bds-chip-selected --> bds-typo
  bds-chip-tag --> bds-typo
  bds-counter-text --> bds-typo
  bds-data-table --> bds-typo
  bds-datepicker-period --> bds-typo
  bds-datepicker-single --> bds-typo
  bds-expansion-panel-header --> bds-typo
  bds-input --> bds-typo
  bds-input-chips --> bds-typo
  bds-input-editable --> bds-typo
  bds-input-password --> bds-typo
  bds-input-phone-number --> bds-typo
  bds-list-item --> bds-typo
  bds-menu-action --> bds-typo
  bds-menu-exibition --> bds-typo
  bds-menu-list-item --> bds-typo
  bds-menu-separation --> bds-typo
  bds-nav-tree --> bds-typo
  bds-nav-tree-item --> bds-typo
  bds-pagination --> bds-typo
  bds-progress-bar --> bds-typo
  bds-radio --> bds-typo
  bds-select --> bds-typo
  bds-select-chips --> bds-typo
  bds-select-option --> bds-typo
  bds-slider --> bds-typo
  bds-step --> bds-typo
  bds-tab --> bds-typo
  bds-tab-group --> bds-typo
  bds-table-cell --> bds-typo
  bds-table-th --> bds-typo
  bds-test-component --> bds-typo
  bds-toast --> bds-typo
  bds-tooltip --> bds-typo
  bds-upload --> bds-typo
  bds-warning --> bds-typo
  style bds-typo fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
