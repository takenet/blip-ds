# uai-textarea-chat



<!-- Auto Generated Below -->


## Overview

Conversational multiline composer for AI chat modules (such as Blip Brain).
Unifies the editable textarea, leading actions slot, and adaptive send button inside a single radius/xl container.
Wrap the app in UaiThemeProvider.

## Properties

| Property        | Attribute        | Description                                                                         | Type      | Default                  |
| --------------- | ---------------- | ----------------------------------------------------------------------------------- | --------- | ------------------------ |
| `ariaLabel`     | `aria-label`     | Accessible label for the textarea when label is omitted.                            | `string`  | `'Converse com o Brain'` |
| `danger`        | `danger`         | Enables error styling and displays errorMessage.                                    | `boolean` | `false`                  |
| `dataTest`      | `data-test`      | Test selector applied to the native textarea.                                       | `string`  | `null`                   |
| `disabled`      | `disabled`       | Disables the textarea and internal actions.                                         | `boolean` | `false`                  |
| `errorMessage`  | `error-message`  | Error message shown below the composer when danger is true.                         | `string`  | `''`                     |
| `helperMessage` | `helper-message` | Helper or privacy caption shown below the composer when danger is false.            | `string`  | `''`                     |
| `label`         | `label`          | Optional visible label above the composer. When omitted in chat, provide ariaLabel. | `string`  | `''`                     |
| `placeholder`   | `placeholder`    | Placeholder shown while empty.                                                      | `string`  | `'Converse com o Brain'` |
| `rows`          | `rows`           | Number of initial visible rows.                                                     | `number`  | `2`                      |
| `sendLabel`     | `send-label`     | Accessible label for the send button.                                               | `string`  | `'Enviar mensagem'`      |
| `showSend`      | `show-send`      | Shows the trailing send icon button.                                                | `boolean` | `true`                   |
| `value`         | `value`          | Current text value.                                                                 | `string`  | `''`                     |


## Events

| Event       | Description                                                                                     | Type                              |
| ----------- | ----------------------------------------------------------------------------------------------- | --------------------------------- |
| `uaiInput`  | Emitted on every input event with the latest value.                                             | `CustomEvent<{ value: string; }>` |
| `uaiSubmit` | Emitted when the user submits via Enter or the send button while value has non-whitespace text. | `CustomEvent<{ value: string; }>` |


## Methods

### `setFocus() => Promise<void>`

Focuses the internal textarea.

#### Returns

Type: `Promise<void>`




## Slots

| Slot             | Description                                                                 |
| ---------------- | --------------------------------------------------------------------------- |
| `"actions-left"` | Leading controls inside the bottom bar (e.g. attach button, mode selector). |


## Shadow Parts

| Part          | Description                                          |
| ------------- | ---------------------------------------------------- |
| `"actions"`   | The internal bottom action bar.                      |
| `"container"` | The unified composer box with border and focus ring. |
| `"message"`   | The helper or error message below the composer.      |
| `"textarea"`  | The native multiline textarea element.               |


## Dependencies

### Depends on

- [uai-icon-button](../uai-icon-button)

### Graph
```mermaid
graph TD;
  uai-textarea-chat --> uai-icon-button
  uai-icon-button --> uai-spinner
  uai-icon-button --> uai-icon
  style uai-textarea-chat fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
