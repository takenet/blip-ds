'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiTableCss = () => `:host{display:block;-webkit-box-sizing:border-box;box-sizing:border-box;width:100%;background-color:var(--uai-surface-paper, #ffffff);color:var(--uai-content-primary, #242729);font-family:var(--uai-font-family-sans, Figtree), sans-serif}:host([data-size=large]){--uai-table-row-height:calc(     var(--uai-sizing-5xl, 4.5rem) + var(--uai-sizing-sm, 1rem)   )}.table__toolbar{display:-ms-flexbox;display:flex;-ms-flex-wrap:wrap;flex-wrap:wrap;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem);padding:var(--uai-spacing-md, 1rem) var(--uai-spacing-lg, 1.5rem);border-bottom:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7)}.table__toolbar--empty{display:none}.table__scroll{container-type:inline-size;width:100%;overflow-x:auto}.table__footer{padding:var(--uai-spacing-md, 1rem) var(--uai-spacing-lg, 1.5rem) var(--uai-spacing-lg, 1.5rem)}.table__footer--empty{display:none}`;

const SIZES = ['default', 'large'];
const UaiTable = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        /** Column widths as a CSS grid-template-columns value, shared by every row. Use to align header and rows, such as "auto repeat(4, 1fr) auto"; avoid sizing cells one by one. */
        this.columns = null;
        /** Row density shared by every data row inside the table: default or large. Use large for taller content; avoid mixing sizes within the same table. */
        this.size = 'default';
        /** Accessible name of the table. Use a short description of the data; pair with a visible title; avoid repeating the column names. */
        this.label = null;
        this.hasToolbar = false;
        this.hasFooter = false;
        this.onToolbarSlotChange = (event) => {
            const slot = event.target;
            this.hasToolbar =
                typeof slot.assignedElements === 'function' ? slot.assignedElements().length > 0 : this.hasSlotContent('toolbar');
        };
        this.onFooterSlotChange = (event) => {
            const slot = event.target;
            this.hasFooter =
                typeof slot.assignedElements === 'function' ? slot.assignedElements().length > 0 : this.hasSlotContent('footer');
        };
    }
    componentWillLoad() {
        this.hasToolbar = this.hasSlotContent('toolbar');
        this.hasFooter = this.hasSlotContent('footer');
    }
    hasSlotContent(name) {
        return Array.from(this.el.children).some((child) => child.getAttribute('slot') === name);
    }
    render() {
        const size = SIZES.find((candidate) => candidate === this.size) || 'default';
        return (index.h(index.Host, { key: '6cdb4874566aa6f24d1758db75a5360f816c9036', "data-size": size, style: this.columns ? { '--uai-table-columns': this.columns } : undefined }, index.h("div", { key: '2d8077796cbb86c93946912f5a62213eeb5197a1', class: { table__toolbar: true, 'table__toolbar--empty': !this.hasToolbar }, part: "toolbar" }, index.h("slot", { key: '27040d4d3f3442f5995a7d3a1801a28f96af95c4', name: "toolbar", onSlotchange: this.onToolbarSlotChange })), index.h("div", { key: 'd080087665985e25be289b9d3d828fe40e9b38a8', class: "table__scroll", part: "scroll", role: "table", "aria-label": this.label }, index.h("slot", { key: 'e2f887f48f94b09bc21d15186cce55d19c9be2da' })), index.h("div", { key: '8714a9f93e8841d4a43ce5b685fb699f665d8e1a', class: { table__footer: true, 'table__footer--empty': !this.hasFooter }, part: "footer" }, index.h("slot", { key: '5d6540f29722ae21a5b5d2596dafd6056741967a', name: "footer", onSlotchange: this.onFooterSlotChange }))));
    }
    get el() { return index.getElement(this); }
};
UaiTable.style = uaiTableCss();

exports.uai_table = UaiTable;
