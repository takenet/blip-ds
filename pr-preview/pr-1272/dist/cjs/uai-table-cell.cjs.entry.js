'use strict';

var index = require('./index-JW9Yq-qX.js');
var deprecation = require('./deprecation-CJdMzX8k.js');

const uaiTableCellCss = () => `:host{display:-ms-flexbox;display:flex;gap:var(--uai-spacing-xs, 0.5rem);-ms-flex-align:center;align-items:center;-ms-flex-pack:start;justify-content:flex-start;-webkit-box-sizing:border-box;box-sizing:border-box;height:100%;min-width:0;padding:0 var(--uai-spacing-md, 1rem);overflow:hidden;white-space:nowrap}:host([sticky=left]){position:-webkit-sticky;position:sticky;left:0;z-index:1;overflow:visible;background-color:var(--uai-surface-paper, #ffffff);background-image:-webkit-gradient(linear, left top, left bottom, from(var(--uai-table-row-overlay, transparent)), to(var(--uai-table-row-overlay, transparent)));background-image:linear-gradient(var(--uai-table-row-overlay, transparent), var(--uai-table-row-overlay, transparent))}:host([sticky=right]){position:-webkit-sticky;position:sticky;right:0;z-index:1;overflow:visible;background-color:var(--uai-surface-paper, #ffffff);background-image:-webkit-gradient(linear, left top, left bottom, from(var(--uai-table-row-overlay, transparent)), to(var(--uai-table-row-overlay, transparent)));background-image:linear-gradient(var(--uai-table-row-overlay, transparent), var(--uai-table-row-overlay, transparent))}:host([justify-content=center]){-ms-flex-pack:center;justify-content:center}:host([justify-content=right]){-ms-flex-pack:end;justify-content:flex-end}${index.transformTag("uai-typo")}{display:-ms-flexbox;display:flex;gap:var(--uai-spacing-xs, 0.5rem);-ms-flex-align:center;align-items:center;min-width:0;margin:calc(-1 * var(--uai-spacing-xs, 0.5rem));padding:var(--uai-spacing-xs, 0.5rem);overflow:hidden}${index.transformTag("uai-typo")}::part(uai-typo__text){display:-ms-inline-flexbox;display:inline-flex;gap:var(--uai-spacing-xs, 0.5rem);-ms-flex-align:center;align-items:center;min-width:0;max-width:100%}::slotted(*){min-width:0;max-width:100%}::slotted(${index.transformTag("uai-avatar")}),::slotted(${index.transformTag("uai-icon")}),::slotted(${index.transformTag("uai-checkbox")}),::slotted(${index.transformTag("uai-icon-button")}){-ms-flex:none;flex:none}`;

const JUSTIFY = ['left', 'center', 'right'];
const UaiTableCell = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        /** Horizontal alignment of the content. Use right for numbers and center for controls; avoid mixing alignments in one column. */
        this.justifyContent = 'left';
        /** Pins the cell to the left or right edge during horizontal scroll. Use left for the checkbox column and right for the actions column; avoid pinning data columns. */
        this.sticky = null;
    }
    render() {
        const justify = JUSTIFY.find((candidate) => candidate === this.justifyContent) || 'left';
        if (justify !== this.justifyContent)
            deprecation.warnLegacyValue('uai-table-cell', 'justifyContent', this.justifyContent, justify);
        return (index.h(index.Host, { key: '52419e2f52794a4753348263b9017036fb67296c', role: "cell" }, index.h("uai-typo", { key: '40ea800e97416419ea88ce3cf93361ea03178b3d', tag: "span", variant: "body-base", margin: false }, index.h("slot", { key: 'd61e1848445d7d95027da9005c9c4161c4a7eaa0' }))));
    }
};
UaiTableCell.style = uaiTableCellCss();

exports.uai_table_cell = UaiTableCell;
