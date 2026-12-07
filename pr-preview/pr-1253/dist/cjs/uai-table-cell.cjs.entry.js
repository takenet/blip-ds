'use strict';

var index = require('./index-GTJCA4wH.js');

const uaiTableCellCss = () => `:host{display:-ms-flexbox;display:flex;gap:var(--uai-spacing-xs, 0.5rem);-ms-flex-align:center;align-items:center;-ms-flex-pack:start;justify-content:flex-start;-webkit-box-sizing:border-box;box-sizing:border-box;height:100%;min-width:0;padding:0 var(--uai-spacing-md, 1rem);overflow:hidden;white-space:nowrap}:host([sticky=left]){position:-webkit-sticky;position:sticky;left:0;z-index:1;overflow:visible;background-color:var(--uai-surface-paper, #ffffff);background-image:-webkit-gradient(linear, left top, left bottom, from(var(--uai-table-row-overlay, transparent)), to(var(--uai-table-row-overlay, transparent)));background-image:linear-gradient(var(--uai-table-row-overlay, transparent), var(--uai-table-row-overlay, transparent))}:host([sticky=right]){position:-webkit-sticky;position:sticky;right:0;z-index:1;overflow:visible;background-color:var(--uai-surface-paper, #ffffff);background-image:-webkit-gradient(linear, left top, left bottom, from(var(--uai-table-row-overlay, transparent)), to(var(--uai-table-row-overlay, transparent)));background-image:linear-gradient(var(--uai-table-row-overlay, transparent), var(--uai-table-row-overlay, transparent))}:host([justify-content=center]){-ms-flex-pack:center;justify-content:center}:host([justify-content=right]){-ms-flex-pack:end;justify-content:flex-end}${index.transformTag("uai-typo")}{display:-ms-flexbox;display:flex;gap:var(--uai-spacing-xs, 0.5rem);-ms-flex-align:center;align-items:center;min-width:0;margin:calc(-1 * var(--uai-spacing-xs, 0.5rem));padding:var(--uai-spacing-xs, 0.5rem);overflow:hidden}${index.transformTag("uai-typo")}::part(uai-typo__text){display:-ms-inline-flexbox;display:inline-flex;gap:var(--uai-spacing-xs, 0.5rem);-ms-flex-align:center;align-items:center;min-width:0;max-width:100%}::slotted(*){min-width:0;max-width:100%}`;

const UaiTableCell = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        /** Horizontal alignment of the content. Use right for numbers and center for controls; avoid mixing alignments in one column. */
        this.justifyContent = 'left';
        /** Pins the cell to the left or right edge during horizontal scroll. Use left for the checkbox column and right for the actions column; avoid pinning data columns. */
        this.sticky = null;
    }
    render() {
        return (index.h(index.Host, { key: '88ff99d56609847d53dd55b11427d2f4a4deb5ed', role: "cell" }, index.h("uai-typo", { key: 'b288297e354b52a248b7fcce92e3b18ddbd69c0f', tag: "span", variant: "body-base", margin: false }, index.h("slot", { key: 'dddb5c0ee3bf105875fed66cd6565f908ba7859f' }))));
    }
};
UaiTableCell.style = uaiTableCellCss();

exports.uai_table_cell = UaiTableCell;
