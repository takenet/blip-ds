export type UaiTableSize = 'default' | 'large';
/**
 * Container of a data table. Use it with UaiTableHeader, UaiTableBody, UaiTableRow, UaiTableTh and UaiTableCell;
 * pair with UaiThemeProvider, toolbar controls (search/filter) in the `toolbar` slot and UaiPagination in the `footer` slot;
 * avoid using it for page layout.
 *
 * @slot - UaiTableHeader and UaiTableBody.
 * @slot toolbar - Optional top toolbar with search input and filter actions.
 * @slot footer - Optional bottom footer such as UaiPagination.
 * @part toolbar - The toolbar wrapper above the scrollable table area.
 * @part scroll - The horizontally scrollable wrapper around the header and rows.
 * @part footer - The footer wrapper below the scrollable table area.
 */
export declare class UaiTable {
    el: HTMLElement;
    /** Column widths as a CSS grid-template-columns value, shared by every row. Use to align header and rows, such as "auto repeat(4, 1fr) auto"; avoid sizing cells one by one. */
    columns?: string;
    /** Row density shared by every data row inside the table: default or large. Use large for taller content; avoid mixing sizes within the same table. */
    size?: UaiTableSize;
    /** Accessible name of the table. Use a short description of the data; pair with a visible title; avoid repeating the column names. */
    label?: string;
    hasToolbar: boolean;
    hasFooter: boolean;
    componentWillLoad(): void;
    private hasSlotContent;
    private onToolbarSlotChange;
    private onFooterSlotChange;
    render(): HTMLElement;
}
