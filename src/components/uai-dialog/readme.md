# uai-dialog



<!-- Auto Generated Below -->


## Overview

Feedback and confirmation dialog with a semantic header, concise message and action buttons.
Built on the native dialog in modal mode: focus moves into it, stays trapped inside, the background becomes inert and focus returns on close.
Use for confirmations, alerts and short decisions; pair with uai-button in the actions slot and UaiThemeProvider;
avoid it for long forms or rich content (use uai-modal) or non-blocking notices (use uai-banner or uai-toast).

## Properties

| Property       | Attribute       | Description                                                                                                                                             | Type                                                      | Default     |
| -------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | ----------- |
| `dataTest`     | `data-test`     | Test selector on the dialog panel. Use for automation; pair with semantic queries; avoid styling by it.                                                 | `string`                                                  | `null`      |
| `dtOutzone`    | `dt-outzone`    | Test selector on the backdrop. Use for automation; pair with semantic queries; avoid styling by it.                                                     | `string`                                                  | `null`      |
| `escapeClose`  | `escape-close`  | Closes the dialog when Escape is pressed. Use false only for mandatory choices; pair with outzoneClose false.                                           | `boolean`                                                 | `true`      |
| `heading`      | `heading`       | Short one-line title shown in the header. Also names the dialog for assistive technology; avoid multi-line headings.                                    | `string`                                                  | `undefined` |
| `icon`         | `icon`          | Optional icon name overriding the default icon for the variant. Use a UAI icon name; omit to keep the semantic default.                                 | `string`                                                  | `undefined` |
| `label`        | `label`         | Accessible name of the dialog when no heading is provided. Use a short sentence; omit when heading is set.                                              | `string`                                                  | `undefined` |
| `message`      | `message`       | Concise body text (up to three lines) explaining the context or consequence. Overridden when default slot content is provided.                          | `string`                                                  | `undefined` |
| `open`         | `open`          | Opens or closes the dialog. Use for declarative control; pair with uaiDialogChanged; avoid toggling it on every render.                                 | `boolean`                                                 | `false`     |
| `outzoneClose` | `outzone-close` | Closes the dialog when the backdrop is clicked. Use false when the person must pick an explicit action.                                                 | `boolean`                                                 | `true`      |
| `variant`      | `variant`       | Semantic variant of the header: system, info, success, warning or error. Use the one that matches the consequence; avoid color alone to convey meaning. | `"error" \| "info" \| "success" \| "system" \| "warning"` | `'system'`  |


## Events

| Event              | Description                                                                                    | Type                                                   |
| ------------------ | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `uaiDialogChanged` | Emitted when the dialog opens or closes. Use to sync external state; avoid duplicate handlers. | `CustomEvent<{ dialogStatus: "opened" \| "closed"; }>` |


## Methods

### `toggle() => Promise<void>`

Opens the dialog when closed and closes it when open. Use for imperative control; pair with uaiDialogChanged.

#### Returns

Type: `Promise<void>`




## Slots

| Slot        | Description                                                                                   |
| ----------- | --------------------------------------------------------------------------------------------- |
|             | Body content of the dialog. Falls back to the message prop when empty.                        |
| `"actions"` | Footer actions aligned to the end, typically one outline uai-button and one solid uai-button. |


## Shadow Parts

| Part        | Description                                                |
| ----------- | ---------------------------------------------------------- |
| `"actions"` | The footer actions container.                              |
| `"body"`    | The message area.                                          |
| `"dialog"`  | The full-screen native dialog container with the backdrop. |
| `"header"`  | The semantic tinted header with icon and title.            |
| `"icon"`    | The header status icon.                                    |
| `"panel"`   | The dialog surface card.                                   |
| `"title"`   | The header heading text.                                   |


## Dependencies

### Depends on

- [uai-icon](../uai-icon)
- [uai-typo](../uai-typo)

### Graph
```mermaid
graph TD;
  uai-dialog --> uai-icon
  uai-dialog --> uai-typo
  style uai-dialog fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
