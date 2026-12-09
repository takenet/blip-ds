# alert-header



<!-- Auto Generated Below -->


> **[DEPRECATED]** Use uai-dialog with variant and heading props instead of bds-alert-header.

## Properties

| Property  | Attribute | Description                                                                                    | Type                                           | Default    |
| --------- | --------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------- | ---------- |
| `icon`    | `icon`    | used for add icon the header. Uses the bds-icon component.                                     | `string`                                       | `null`     |
| `variant` | `variant` | Variant. Entered as one of the variant. Can be one of: 'system', 'error', 'warning', 'delete'; | `"delete" \| "error" \| "system" \| "warning"` | `'system'` |


## Slots

| Slot | Description      |
| ---- | ---------------- |
|      | The default slot |


## Dependencies

### Depends on

- [bds-icon](../../icon)
- [bds-typo](../../typo)

### Graph
```mermaid
graph TD;
  bds-alert-header --> bds-icon
  bds-alert-header --> bds-typo
  style bds-alert-header fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
