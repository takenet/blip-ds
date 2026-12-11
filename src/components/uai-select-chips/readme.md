# uai-select-chips



<!-- Auto Generated Below -->


## Overview

Field to choose multiple options from a filterable list and optionally create new ones as removable chips.
Preserves the bds-select-chips contract with UAI semantic tokens, native form participation and keyboard navigation.
Use it for selecting multiple tags, categories or recipients from known options; pair with a visible label and
UaiButton in forms; avoid it for single choice (use uai-select) or free-only entry without options (use
uai-input-chips). Wrap the app in UaiThemeProvider.

## Properties

| Property               | Attribute                | Description                                                                                                                            | Type                               | Default     |
| ---------------------- | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- | ----------- |
| `ariaLabel`            | `aria-label`             | Accessible name when label is omitted.                                                                                                 | `string`                           | `null`      |
| `canAddNew`            | `can-add-new`            | Allows creating a new chip when the typed text does not match an existing option.                                                      | `boolean`                          | `true`      |
| `chips`                | `chips`                  | Selected values displayed as removable chips. Accepts an array or JSON array string.                                                   | `string \| string[]`               | `[]`        |
| `danger`               | `danger`                 | Error state. Use together with errorMessage; avoid color alone to explain the problem.                                                 | `boolean`                          | `false`     |
| `dataTest`             | `data-test`              | Test selector applied to the native text input.                                                                                        | `string`                           | `null`      |
| `delimiters`           | --                       | Pattern that splits pasted or typed text into multiple chips. Default: comma or semicolon.                                             | `RegExp`                           | `/,\|;/`    |
| `disabled`             | `disabled`               | Prevents opening, typing and removing chips.                                                                                           | `boolean`                          | `false`     |
| `duplicated`           | `duplicated`             | When true, accepts duplicate chips. When false (default), ignores case-insensitive duplicates.                                         | `boolean`                          | `false`     |
| `errorMessage`         | `error-message`          | Error message shown below the field while danger is true.                                                                              | `string`                           | `''`        |
| `helperMessage`        | `helper-message`         | Helper text shown below the field when no error or success state is active.                                                            | `string`                           | `''`        |
| `icon`                 | `icon`                   | Optional leading UAI icon name inside the field.                                                                                       | `string`                           | `''`        |
| `inputName`            | `input-name`             | Legacy alias for name.                                                                                                                 | `string`                           | `''`        |
| `label`                | `label`                  | Visible label above the field. Pair with helperMessage; omit only when ariaLabel names the field.                                      | `string`                           | `''`        |
| `language`             | `language`               | Language for built-in accessible labels and validation messages: 'pt_BR' (default), 'en_US' or 'es_ES'.                                | `"en_US" \| "es_ES" \| "pt_BR"`    | `'pt_BR'`   |
| `maxlength`            | `maxlength`              | Maximum character length allowed for typed input and created chips.                                                                    | `number`                           | `undefined` |
| `name`                 | `name`                   | Name of the values in submitted form data; each chip is submitted as an entry.                                                         | `string`                           | `undefined` |
| `newPrefix`            | `new-prefix`             | Prefix displayed before a new option when canAddNew is true.                                                                           | `string`                           | `''`        |
| `notFoundMessage`      | `not-found-message`      | Empty-state text shown when no options match and canAddNew is false.                                                                   | `string`                           | `undefined` |
| `options`              | `options`                | Options list as an array of { value, label, icon?, disabled? } or JSON string. Takes precedence over slotted UaiSelectOption children. | `UaiSelectChipsOption[] \| string` | `undefined` |
| `optionsPosition`      | `options-position`       | Placement preference for the dropdown list: 'auto' (default), 'top' or 'bottom'.                                                       | `"auto" \| "bottom" \| "top"`      | `'auto'`    |
| `placeholder`          | `placeholder`            | Text shown when there are no chips and no typed value.                                                                                 | `string`                           | `''`        |
| `required`             | `required`               | Requires at least one chip before the form is valid.                                                                                   | `boolean`                          | `false`     |
| `requiredErrorMessage` | `required-error-message` | Error text used when required is true and no chip is selected.                                                                         | `string`                           | `undefined` |
| `size`                 | `size`                   | Field height: 'medium' (default) or 'short' for dense toolbars.                                                                        | `"medium" \| "short"`              | `'medium'`  |
| `success`              | `success`                | Success state. Use after a valid selection; pair with successMessage.                                                                  | `boolean`                          | `false`     |
| `successMessage`       | `success-message`        | Success text shown below the field while success is true.                                                                              | `string`                           | `''`        |
| `type`                 | `type`                   | Validation mode: 'text' (default) or 'email'.                                                                                          | `"email" \| "text"`                | `'text'`    |
| `value`                | `value`                  | Current filter/input text before turning into a chip.                                                                                  | `string`                           | `''`        |


## Events

| Event                 | Description                                                                                 | Type                                     |
| --------------------- | ------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `uaiBlur`             | Emitted when the field loses focus.                                                         | `CustomEvent<void>`                      |
| `uaiCancel`           | Emitted when the dropdown closes via Escape or outside click.                               | `CustomEvent<void>`                      |
| `uaiChange`           | Emitted when the selected options list changes. detail: { value: Array<{ label, value }> }. | `CustomEvent<UaiSelectChipsChange>`      |
| `uaiChangeChips`      | Emitted when the chips array changes. detail: { data: string[], value: number }.            | `CustomEvent<UaiSelectChipsChipsChange>` |
| `uaiFocus`            | Emitted when the field receives focus.                                                      | `CustomEvent<void>`                      |
| `uaiSelectChipsInput` | Emitted on every input event in the text field.                                             | `CustomEvent<InputEvent>`                |
| `uaiSubmit`           | Emitted when the user confirms a chip via Enter.                                            | `CustomEvent<void>`                      |


## Methods

### `add(value?: string) => Promise<void>`

Adds a chip programmatically (or commits the current typed value when omitted).

#### Parameters

| Name    | Type     | Description |
| ------- | -------- | ----------- |
| `value` | `string` |             |

#### Returns

Type: `Promise<void>`



### `clear() => Promise<void>`

Clears all selected chips and the typed filter text.

#### Returns

Type: `Promise<void>`



### `getChips() => Promise<string[]>`

Returns the current array of selected chip labels.

#### Returns

Type: `Promise<string[]>`



### `isValid() => Promise<boolean>`

Returns whether all selected chips satisfy required and type validations.

#### Returns

Type: `Promise<boolean>`



### `removeFocus() => Promise<void>`

Removes focus from the internal text input.

#### Returns

Type: `Promise<void>`



### `setFocus() => Promise<void>`

Moves focus to the internal text input.

#### Returns

Type: `Promise<void>`




## Slots

| Slot | Description                                                                              |
| ---- | ---------------------------------------------------------------------------------------- |
|      | UaiSelectOption elements when options are written in markup instead of the options prop. |


## Shadow Parts

| Part                 | Description                                                    |
| -------------------- | -------------------------------------------------------------- |
| `"chip"`             | Each selected chip.                                            |
| `"chip-remove"`      | The remove button of each chip.                                |
| `"chips"`            | The list of selected chips.                                    |
| `"input"`            | The native text input used to filter options and create chips. |
| `"select-container"` | The field box with border, icon, chips, input and arrow.       |
| `"select-list"`      | The floating list of options.                                  |
| `"select-message"`   | The helper, error or success message below the field.          |
| `"select-option"`    | Each option in the list.                                       |


## CSS Custom Properties

| Name                       | Description                                                      |
| -------------------------- | ---------------------------------------------------------------- |
| `--uai-select-chips-width` | Width of the field. Defaults to the full width of the container. |


## Dependencies

### Depends on

- [uai-icon](../uai-icon)
- [uai-typo](../uai-typo)

### Graph
```mermaid
graph TD;
  uai-select-chips --> uai-icon
  uai-select-chips --> uai-typo
  style uai-select-chips fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
