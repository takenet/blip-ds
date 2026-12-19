# uai-action-bar



<!-- Auto Generated Below -->


## Overview

Adaptive action bar for long forms and multi-step flows. Floats fixed at the bottom of the viewport while content
remains below, and docks seamlessly into its reserved footer container at the end of the paper.
Wrap the app in UaiThemeProvider.

## Properties

| Property              | Attribute               | Description                                                                                        | Type                     | Default                 |
| --------------------- | ----------------------- | -------------------------------------------------------------------------------------------------- | ------------------------ | ----------------------- |
| `cancelLabel`         | `cancel-label`          | Label of the leading cancel button.                                                                | `string`                 | `'Cancelar'`            |
| `dataTest`            | `data-test`             | Test selector applied to the action bar surface.                                                   | `string`                 | `null`                  |
| `position`            | `position`              | Explicit position override: 'floating' or 'docked'. Omit to enable automatic scroll-based docking. | `"docked" \| "floating"` | `undefined`             |
| `primaryDisabled`     | `primary-disabled`      | Disables the primary action button.                                                                | `boolean`                | `false`                 |
| `primaryLabel`        | `primary-label`         | Label of the primary solid button.                                                                 | `string`                 | `'Avançar'`             |
| `requirementText`     | `requirement-text`      | Warning text shown in feedback/error color when required fields are missing.                       | `string`                 | `null`                  |
| `saving`              | `saving`                | Shows the saving spinner and savingText in a polite live region.                                   | `boolean`                | `false`                 |
| `savingText`          | `saving-text`           | Label shown alongside the spinner while saving is true.                                            | `string`                 | `'Salvando alterações'` |
| `scrollContainer`     | `scroll-container`      | CSS selector of the scroll container to observe when docking automatically. Defaults to window.    | `string`                 | `null`                  |
| `secondaryLabel`      | `secondary-label`       | Label of the secondary outline button.                                                             | `string`                 | `'Voltar'`              |
| `showCancel`          | `show-cancel`           | Shows the leading ghost cancel button.                                                             | `boolean`                | `true`                  |
| `showSecondaryAction` | `show-secondary-action` | Shows the secondary outline button before the primary action.                                      | `boolean`                | `true`                  |
| `updatedText`         | `updated-text`          | Secondary metadata text such as last updated date.                                                 | `string`                 | `null`                  |


## Events

| Event                | Description                                          | Type                |
| -------------------- | ---------------------------------------------------- | ------------------- |
| `uaiCancel`          | Emitted when the cancel button is clicked.           | `CustomEvent<void>` |
| `uaiPrimaryAction`   | Emitted when the primary action button is clicked.   | `CustomEvent<void>` |
| `uaiSecondaryAction` | Emitted when the secondary action button is clicked. | `CustomEvent<void>` |


## Methods

### `shake() => Promise<void>`

Triggers a brief horizontal shake animation on the action bar to draw attention to missing requirements.

#### Returns

Type: `Promise<void>`




## Slots

| Slot        | Description                                                                               |
| ----------- | ----------------------------------------------------------------------------------------- |
| `"actions"` | Optional custom trailing action controls replacing the default secondary/primary buttons. |
| `"status"`  | Optional custom status content between the cancel action and trailing buttons.            |


## Shadow Parts

| Part        | Description                     |
| ----------- | ------------------------------- |
| `"actions"` | The trailing actions container. |
| `"bar"`     | The visible action bar surface. |


## Dependencies

### Depends on

- [uai-button](../uai-button)
- [uai-icon](../uai-icon)
- [uai-spinner](../uai-spinner)

### Graph
```mermaid
graph TD;
  uai-action-bar --> uai-button
  uai-action-bar --> uai-icon
  uai-action-bar --> uai-spinner
  uai-button --> uai-icon
  uai-button --> bds-icon
  uai-button --> uai-spinner
  uai-button --> uai-typo
  style uai-action-bar fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
