'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiTableCellCss = () => `:host{display:-ms-flexbox;display:flex;gap:var(--uai-spacing-xs, 0.5rem);-ms-flex-align:center;align-items:center;-ms-flex-pack:start;justify-content:flex-start;-webkit-box-sizing:border-box;box-sizing:border-box;height:100%;min-width:0;padding:0 var(--uai-spacing-md, 1rem);overflow:hidden;white-space:nowrap}:host([sticky=left]){position:-webkit-sticky;position:sticky;left:0;z-index:1;overflow:visible;background-color:var(--uai-surface-paper, #ffffff);background-image:-webkit-gradient(linear, left top, left bottom, from(var(--uai-table-row-overlay, transparent)), to(var(--uai-table-row-overlay, transparent)));background-image:linear-gradient(var(--uai-table-row-overlay, transparent), var(--uai-table-row-overlay, transparent))}:host([sticky=right]){position:-webkit-sticky;position:sticky;right:0;z-index:1;overflow:visible;background-color:var(--uai-surface-paper, #ffffff);background-image:-webkit-gradient(linear, left top, left bottom, from(var(--uai-table-row-overlay, transparent)), to(var(--uai-table-row-overlay, transparent)));background-image:linear-gradient(var(--uai-table-row-overlay, transparent), var(--uai-table-row-overlay, transparent))}:host([justify-content=center]){-ms-flex-pack:center;justify-content:center}:host([justify-content=right]){-ms-flex-pack:end;justify-content:flex-end}${index.transformTag("uai-typo")}{display:-ms-flexbox;display:flex;gap:var(--uai-spacing-xs, 0.5rem);-ms-flex-align:center;align-items:center;min-width:0;margin:calc(-1 * var(--uai-spacing-xs, 0.5rem));padding:var(--uai-spacing-xs, 0.5rem);overflow:hidden}${index.transformTag("uai-typo")}::part(uai-typo__text){display:-ms-inline-flexbox;display:inline-flex;gap:var(--uai-spacing-xs, 0.5rem);-ms-flex-align:center;align-items:center;min-width:0;max-width:100%}::slotted(*){min-width:0;max-width:100%}::slotted(${index.transformTag("uai-avatar")}),::slotted(${index.transformTag("uai-icon")}),::slotted(${index.transformTag("uai-checkbox")}),::slotted(${index.transformTag("uai-icon-button")}){-ms-flex:none;flex:none}`;

const UaiTableCell = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        /** Horizontal alignment of the content. Use right for numbers and center for controls; avoid mixing alignments in one column. */
        this.justifyContent = 'left';
        /** Pins the cell to the left or right edge during horizontal scroll. Use left for the checkbox column and right for the actions column; avoid pinning data columns. */
        this.sticky = null;
    }
    render() {
        return (index.h(index.Host, { key: '6f80889ecf5e043aeca95084b3ecf25ca516845f', role: "cell" }, index.h("uai-typo", { key: '9aafd2c5d3dd9f57303fc09497dced5f2fe722a7', tag: "span", variant: "body-base", margin: false }, index.h("slot", { key: '3c9932dfe80e940656e8ac805df817a6373eff12' }))));
    }
};
UaiTableCell.style = uaiTableCellCss();

exports.uai_table_cell = UaiTableCell;
