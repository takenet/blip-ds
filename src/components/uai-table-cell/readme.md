# uai-table-cell



<!-- Auto Generated Below -->


## Overview

Data cell of UaiTableRow. Use it for text or composed content such as avatars, badges and buttons;
pair with UaiTableRow. The cell stays fixed to its row height and clips overflow; use sticky="left"
for the selection column and sticky="right" for the actions column when the table scrolls horizontally.

## Properties

| Property         | Attribute         | Description                                                                                                                                                      | Type                            | Default  |
| ---------------- | ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- | -------- |
| `justifyContent` | `justify-content` | Horizontal alignment of the content. Use right for numbers and center for controls; avoid mixing alignments in one column.                                       | `"center" \| "left" \| "right"` | `'left'` |
| `sticky`         | `sticky`          | Pins the cell to the left or right edge during horizontal scroll. Use left for the checkbox column and right for the actions column; avoid pinning data columns. | `"left" \| "right"`             | `null`   |


## Slots

| Slot | Description   |
| ---- | ------------- |
|      | Cell content. |


## Dependencies

### Depends on

- [uai-typo](../uai-typo)

### Graph
```mermaid
graph TD;
  uai-table-cell --> uai-typo
  style uai-table-cell fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
