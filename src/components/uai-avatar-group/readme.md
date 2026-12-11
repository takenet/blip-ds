# uai-avatar-group



<!-- Auto Generated Below -->


## Overview

Overlapping horizontal stack of up to five UaiAvatar items with an overflow counter pill (+N).
Preserves the bds-avatar-group contract with UAI semantic tokens and adds the micro size.
Wrap the app in UaiThemeProvider.

## Properties

| Property    | Attribute    | Description                                                                                             | Type                                                                            | Default      |
| ----------- | ------------ | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------ |
| `ariaLabel` | `aria-label` | Accessible label for the group when interactive or standalone. Recommended for contextual descriptions. | `string`                                                                        | `null`       |
| `canClick`  | `can-click`  | Enables interactive button semantics (role="button", keyboard Enter/Space, pointer cursor).             | `boolean`                                                                       | `false`      |
| `dataTest`  | `data-test`  | Test selector applied to the group container.                                                           | `string`                                                                        | `null`       |
| `language`  | `language`   | Language used for default accessible labels: pt_BR (default), en_US or es_MX.                           | `"en_US" \| "es_MX" \| "pt_BR"`                                                 | `'pt_BR'`    |
| `size`      | `size`       | Avatar size: micro, extra-small, small, standard (default), large or extra-large.                       | `"extra-large" \| "extra-small" \| "large" \| "micro" \| "small" \| "standard"` | `'standard'` |
| `users`     | `users`      | List of users (JSON string or array). Displays up to 5 avatars plus a "+N" overflow pill.               | `UaiAvatarGroupUser[] \| string`                                                | `undefined`  |


## Events

| Event                 | Description                                                                            | Type                                         |
| --------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------- |
| `uaiClickAvatarGroup` | Emitted when the group is clicked or activated via Enter/Space while canClick is true. | `CustomEvent<KeyboardEvent \| PointerEvent>` |


## Slots

| Slot | Description                                                      |
| ---- | ---------------------------------------------------------------- |
|      | Optional custom UaiAvatar children when `users` is not supplied. |


## Shadow Parts

| Part         | Description                                                          |
| ------------ | -------------------------------------------------------------------- |
| `"group"`    | The horizontal flex container holding the avatars and overflow pill. |
| `"overflow"` | The "+N" counter pill shown when there are more than five users.     |


## Dependencies

### Depends on

- [uai-avatar](../uai-avatar)

### Graph
```mermaid
graph TD;
  uai-avatar-group --> uai-avatar
  uai-avatar --> uai-icon
  style uai-avatar-group fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
