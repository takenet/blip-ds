# bds-accordion-header

> **[DEPRECATED]** Use uai-accordion-group, uai-accordion, uai-accordion-header and uai-accordion-body with UaiThemeProvider for tokenized styling.



<!-- Auto Generated Below -->


> **[DEPRECATED]** Use uai-accordion-header with UaiThemeProvider for tokenized styling.

## Properties

| Property         | Attribute         | Description                                                             | Type     | Default     |
| ---------------- | ----------------- | ----------------------------------------------------------------------- | -------- | ----------- |
| `accordionTitle` | `accordion-title` | Accordion Title. Used to add title in header accordion.                 | `string` | `null`      |
| `avatarName`     | `avatar-name`     | Avatar Name. Used to add avatar in header accordion.                    | `string` | `null`      |
| `avatarThumb`    | `avatar-thumb`    | Avatar Thumb. Used to add avatar in header accordion.                   | `string` | `null`      |
| `dataTest`       | `data-test`       | Data test is the prop to specifically test the component action object. | `string` | `null`      |
| `icon`           | `icon`            | Icon. Used to add icon in header accordion.                             | `string` | `null`      |
| `iconColor`      | `icon-color`      | Icon color. Used to set the color of icons in the accordion header.     | `string` | `'inherit'` |


## Methods

### `close() => Promise<void>`



#### Returns

Type: `Promise<void>`



### `open() => Promise<void>`



#### Returns

Type: `Promise<void>`



### `toggle() => Promise<void>`



#### Returns

Type: `Promise<void>`




## Slots

| Slot | Description      |
| ---- | ---------------- |
|      | The default slot |


## Dependencies

### Depends on

- [bds-avatar](../avatar)
- [bds-icon](../icon)
- [bds-typo](../typo)

### Graph
```mermaid
graph TD;
  bds-accordion-header --> bds-avatar
  bds-accordion-header --> bds-icon
  bds-accordion-header --> bds-typo
  bds-avatar --> bds-typo
  bds-avatar --> bds-icon
  style bds-accordion-header fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
