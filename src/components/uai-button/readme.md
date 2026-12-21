# uai-button



<!-- Auto Generated Below -->


## Overview

Button that triggers an action. Use variant "solid" for the main action of a screen and "outline" or "text" for the others;
color says what the action does (primary, content, positive, negative). With `href` it is a link that looks the same, for
navigation to another page: it opens in another tab with the browser's own gestures.
The label is the children. Icons use UaiIcon names. Wrap the app in UaiThemeProvider.

## Properties

| Property            | Attribute             | Description                                                                                                                                                                                                                                                                                                                                                                                                                              | Type                                                                      | Default     |
| ------------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ----------- |
| `ariaControls`      | `aria-controls`       | Ids of the elements the button controls, separated by spaces, such as the uai-datepicker it opens. Use on activators of a panel; pair with aria-expanded; avoid on buttons that do not control another element. The ids are looked up in the button's document or shadow root.                                                                                                                                                           | `string`                                                                  | `null`      |
| `ariaExpanded`      | `aria-expanded`       | Expansion state of a controlled panel. Use on disclosure actions; pair with an overlay; avoid on unrelated buttons.                                                                                                                                                                                                                                                                                                                      | `"false" \| "true"`                                                       | `null`      |
| `ariaHaspopup`      | `aria-haspopup`       | Type of popup the button opens. Use on activators of menus, listboxes and dialogs, such as uai-dropdown; pair with aria-expanded; avoid on buttons that do not open a popup.                                                                                                                                                                                                                                                             | `"dialog" \| "grid" \| "listbox" \| "menu" \| "tree" \| "true"`           | `null`      |
| `ariaLabel`         | `aria-label`          | Accessible name of the button. Required when the button has no visible label.                                                                                                                                                                                                                                                                                                                                                            | `string`                                                                  | `null`      |
| `arrow`             | `arrow`               | If true, renders an 'arrow-right' icon after the label.                                                                                                                                                                                                                                                                                                                                                                                  | `boolean`                                                                 | `false`     |
| `bdsLoading`        | `bds-loading`         | <span style="color:red">**[DEPRECATED]**</span> Use loading instead. Legacy alias of loading kept from bds-button. Use only while migrating; pair with nothing; avoid in new code: true also shows the spinner and blocks uaiClick.<br/><br/>                                                                                                                                                                                            | `boolean`                                                                 | `undefined` |
| `bdsLoadingColor`   | `bds-loading-color`   | <span style="color:red">**[DEPRECATED]**</span> The spinner follows the button variant and color. This prop has no effect.<br/><br/>                                                                                                                                                                                                                                                                                                     | `"content" \| "current" \| "light" \| "main" \| "negative" \| "positive"` | `undefined` |
| `bdsLoadingVariant` | `bds-loading-variant` | <span style="color:red">**[DEPRECATED]**</span> The spinner follows the button variant and color. This prop has no effect.<br/><br/>                                                                                                                                                                                                                                                                                                     | `"delete" \| "ghost" \| "primary" \| "secondary" \| "tertiary"`           | `undefined` |
| `block`             | `block`               | If true, the button takes the full width of its container.                                                                                                                                                                                                                                                                                                                                                                               | `boolean`                                                                 | `false`     |
| `color`             | `color`               | Color of the button. Can be one of: 'primary' (default), 'content', 'negative', 'positive'. When it is not set, a legacy variant defines the color; any color set as attribute or property wins over it.                                                                                                                                                                                                                                 | `"content" \| "negative" \| "positive" \| "primary"`                      | `undefined` |
| `dataTest`          | `data-test`           | Data test is the prop to specifically test the component action object.                                                                                                                                                                                                                                                                                                                                                                  | `string`                                                                  | `null`      |
| `disabled`          | `disabled`            | If true, the button is disabled.                                                                                                                                                                                                                                                                                                                                                                                                         | `boolean`                                                                 | `false`     |
| `fullWidth`         | `full-width`          | If true, the button takes the full width of its container with centered content.                                                                                                                                                                                                                                                                                                                                                         | `boolean`                                                                 | `false`     |
| `groupIcon`         | `group-icon`          | <span style="color:red">**[DEPRECATED]**</span> Put the left icon and the label together in the default slot instead. If true, keeps the left icon together with the label when justifyContent is 'space-between'.<br/><br/>                                                                                                                                                                                                             | `boolean`                                                                 | `undefined` |
| `href`              | `href`                | Address the button leads to. With it, the button renders a link (an `a` element) with the same look: it opens in another tab with the browser's own gestures (right click, Ctrl+click, the middle button). Use for navigation; keep the button for actions. uaiClick still fires with the native click, so an app router can call `preventDefault()` on a plain click and navigate itself. Disabled or loading, the link has no address. | `string`                                                                  | `null`      |
| `icon`              | `icon`                | Icon rendered before the label. Uses the bds-icon component. Takes precedence over iconLeft.                                                                                                                                                                                                                                                                                                                                             | `string`                                                                  | `null`      |
| `iconLeft`          | `icon-left`           | Icon rendered before the label. Uses the bds-icon component.                                                                                                                                                                                                                                                                                                                                                                             | `string`                                                                  | `null`      |
| `iconRight`         | `icon-right`          | Icon rendered after the label. Uses the bds-icon component.                                                                                                                                                                                                                                                                                                                                                                              | `string`                                                                  | `null`      |
| `iconTheme`         | `icon-theme`          | Theme of the icons. Can be one of: 'outline', 'solid'.                                                                                                                                                                                                                                                                                                                                                                                   | `"outline" \| "solid"`                                                    | `'outline'` |
| `justifyContent`    | `justify-content`     | Horizontal alignment of the button content. Can be one of: 'center' (default), 'space-between' (left content to the left, right content to the right).                                                                                                                                                                                                                                                                                   | `"center" \| "space-between"`                                             | `'center'`  |
| `loading`           | `loading`             | If true, shows a loading spinner and blocks uaiClick.                                                                                                                                                                                                                                                                                                                                                                                    | `boolean`                                                                 | `false`     |
| `rel`               | `rel`                 | Relationship of the link to the page it leads to. Only with href; `noopener` is added for `_blank`.                                                                                                                                                                                                                                                                                                                                      | `string`                                                                  | `null`      |
| `size`              | `size`                | Size of the button. Can be one of: 'compact' (`control-height/compact`), 'short' (`control-height/short`), 'medium' (`control-height/medium`), 'large' (`control-height/large`). The legacy bds-button values are deprecated and still accepted with a warning: 'tall' renders 'large' and 'standard' renders 'medium'.                                                                                                                  | `"compact" \| "large" \| "medium" \| "short"`                             | `'medium'`  |
| `target`            | `target`              | Where the link opens, such as `_blank` for another tab. Only with href.                                                                                                                                                                                                                                                                                                                                                                  | `string`                                                                  | `null`      |
| `type`              | `type`                | Type of the button. Can be one of: 'button', 'submit', 'reset'. 'submit' and 'reset' act on the enclosing form.                                                                                                                                                                                                                                                                                                                          | `"button" \| "reset" \| "submit"`                                         | `'button'`  |
| `typeIcon`          | `type-icon`           | Type of the icons. Can be one of: 'icon', 'logo', 'emoji'.                                                                                                                                                                                                                                                                                                                                                                               | `"emoji" \| "icon" \| "logo"`                                             | `'icon'`    |
| `variant`           | `variant`             | Visual style of the button. Can be one of: 'solid', 'outline', 'text'. The legacy bds-button values are deprecated and still accepted with a warning, mapped to their current pair: 'primary' (solid primary), 'secondary' and 'secondary--white' (outline content), 'tertiary' and 'ghost' (text content), 'delete' (solid negative), 'dashed' (outline content) and 'facebook' (outline). An explicit color wins over the mapped one.  | `"outline" \| "solid" \| "text"`                                          | `'solid'`   |


## Events

| Event      | Description                                                                                                                                         | Type                      |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `uaiClick` | Emitted when the button is activated by click, Enter or Space. Carries the native click event. Not emitted while the button is disabled or loading. | `CustomEvent<MouseEvent>` |


## Methods

### `isActive(value: boolean) => Promise<void>`

Sets the active (pressed) state of the button.

#### Parameters

| Name    | Type      | Description |
| ------- | --------- | ----------- |
| `value` | `boolean` |             |

#### Returns

Type: `Promise<void>`



### `setColor(color: UaiButtonColor) => Promise<void>`

Sets the color of the button.

#### Parameters

| Name    | Type                                                 | Description |
| ------- | ---------------------------------------------------- | ----------- |
| `color` | `"content" \| "positive" \| "negative" \| "primary"` |             |

#### Returns

Type: `Promise<void>`



### `setDirection(direction: UaiButtonDirection) => Promise<void>`

Sets the direction of the group the button belongs to.

#### Parameters

| Name        | Type                | Description |
| ----------- | ------------------- | ----------- |
| `direction` | `"row" \| "column"` |             |

#### Returns

Type: `Promise<void>`



### `setFocus() => Promise<void>`

Focuses the native button (or link). Use to restore keyboard focus; pair with overlays; avoid accessing the button Shadow DOM.

#### Returns

Type: `Promise<void>`



### `setPosition(position: UaiButtonPosition) => Promise<void>`

Sets the position of the button inside a group.

#### Parameters

| Name       | Type                            | Description |
| ---------- | ------------------------------- | ----------- |
| `position` | `"first" \| "last" \| "middle"` |             |

#### Returns

Type: `Promise<void>`



### `setSize(size: UaiButtonSize) => Promise<void>`

Sets the size of the button.

#### Parameters

| Name   | Type                                          | Description |
| ------ | --------------------------------------------- | ----------- |
| `size` | `"medium" \| "large" \| "short" \| "compact"` |             |

#### Returns

Type: `Promise<void>`



### `setVariant(variant: UaiButtonVariant) => Promise<void>`

Sets the variant of the button.

#### Parameters

| Name      | Type                             | Description |
| --------- | -------------------------------- | ----------- |
| `variant` | `"outline" \| "solid" \| "text"` |             |

#### Returns

Type: `Promise<void>`




## Slots

| Slot | Description                                                                              |
| ---- | ---------------------------------------------------------------------------------------- |
|      | Label of the button. Put the left icon and the label together here when using groupIcon. |


## Shadow Parts

| Part       | Description                                                    |
| ---------- | -------------------------------------------------------------- |
| `"button"` | The native button element, or the native link (`a`) with href. |


## Dependencies

### Used by

 - [uai-action-bar](../uai-action-bar)
 - [uai-breadcrumb](../uai-breadcrumb)
 - [uai-datepicker](../uai-datepicker)
 - [uai-filter-bar](../uai-filter-bar)
 - [uai-list-item](../uai-list-item)
 - [uai-pagination](../uai-pagination)
 - [uai-rich-text](../uai-rich-text)
 - [uai-tab-group](../uai-tab-group)

### Depends on

- [uai-icon](../uai-icon)
- [bds-icon](../icon)
- [uai-spinner](../uai-spinner)
- [uai-typo](../uai-typo)

### Graph
```mermaid
graph TD;
  uai-button --> uai-icon
  uai-button --> bds-icon
  uai-button --> uai-spinner
  uai-button --> uai-typo
  uai-action-bar --> uai-button
  uai-breadcrumb --> uai-button
  uai-datepicker --> uai-button
  uai-filter-bar --> uai-button
  uai-list-item --> uai-button
  uai-pagination --> uai-button
  uai-rich-text --> uai-button
  uai-tab-group --> uai-button
  style uai-button fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
