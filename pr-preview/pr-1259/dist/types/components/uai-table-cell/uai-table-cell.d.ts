export type UaiTableJustify = 'left' | 'center' | 'right';
export type UaiTableSticky = 'left' | 'right';
/**
 * Data cell of UaiTableRow. Use it for text or composed content such as avatars, badges and buttons;
 * pair with UaiTableRow. The cell stays fixed to its row height and clips overflow; use sticky="left"
 * for the selection column and sticky="right" for the actions column when the table scrolls horizontally.
 *
 * @slot - Cell content.
 */
export declare class UaiTableCell {
    /** Horizontal alignment of the content. Use right for numbers and center for controls; avoid mixing alignments in one column. */
    justifyContent?: UaiTableJustify;
    /** Pins the cell to the left or right edge during horizontal scroll. Use left for the checkbox column and right for the actions column; avoid pinning data columns. */
    sticky?: UaiTableSticky;
    render(): HTMLElement;
}
