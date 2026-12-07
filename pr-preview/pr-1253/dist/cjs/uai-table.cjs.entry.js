'use strict';

var index = require('./index-GTJCA4wH.js');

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
        return (index.h(index.Host, { key: 'd199f32e2542909d91a8e0e066a778c6aea2b996', role: "table", "aria-label": this.label, "data-size": size, style: this.columns ? { '--uai-table-columns': this.columns } : undefined }, index.h("div", { key: 'd956abb84b49592b05d92e2e1e359568bef9eca7', class: { table__toolbar: true, 'table__toolbar--empty': !this.hasToolbar }, part: "toolbar" }, index.h("slot", { key: 'eedcc3800f71f8172272b7f735c1902471690ac0', name: "toolbar", onSlotchange: this.onToolbarSlotChange })), index.h("div", { key: 'cf59b574a306d184e543d8f919ccc353406d7693', class: "table__scroll", part: "scroll" }, index.h("slot", { key: '615b888b47e299e7a044b0d38354ace7b2493f22' })), index.h("div", { key: '8615d265ac60d4283ca3b705da03df9ced19c1d7', class: { table__footer: true, 'table__footer--empty': !this.hasFooter }, part: "footer" }, index.h("slot", { key: '7731766b71ca6f4db965a64f623eae526bdbe9b6', name: "footer", onSlotchange: this.onFooterSlotChange }))));
    }
    get el() { return index.getElement(this); }
};
UaiTable.style = uaiTableCss();

exports.uai_table = UaiTable;
