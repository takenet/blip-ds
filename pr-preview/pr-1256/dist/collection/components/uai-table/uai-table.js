import { Host, h } from "@stencil/core";
import { warnLegacyValue } from "../../utils/deprecation";
const SIZES = ['default', 'large'];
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
export class UaiTable {
    constructor() {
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
        if (size !== this.size)
            warnLegacyValue('uai-table', 'size', this.size, size);
        return (h(Host, { key: 'd6cbb89648d85a318f5bad1ed53d5955074bd597', "data-size": size, style: this.columns ? { '--uai-table-columns': this.columns } : undefined }, h("div", { key: '2eaf208b1d9e67508399a23f37a533f91298a906', class: { table__toolbar: true, 'table__toolbar--empty': !this.hasToolbar }, part: "toolbar" }, h("slot", { key: 'b96ffe3165de1832e611fb3f308abcd3b7533eca', name: "toolbar", onSlotchange: this.onToolbarSlotChange })), h("div", { key: 'e13fe180089d09859782afdaf77ee89328f51a3b', class: "table__scroll", part: "scroll", role: "table", "aria-label": this.label }, h("slot", { key: '9b01fc9498b1ad1ea0da8913e56bf5632944f8bc' })), h("div", { key: '2a3c8d031b1c0e3176b88d5be168ed3c39735a44', class: { table__footer: true, 'table__footer--empty': !this.hasFooter }, part: "footer" }, h("slot", { key: '1bc03b5033cd2dc968d10502440295e43bf5f6c4', name: "footer", onSlotchange: this.onFooterSlotChange }))));
    }
    static get is() { return "uai-table"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-table.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-table.css"]
        };
    }
    static get properties() {
        return {
            "columns": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Column widths as a CSS grid-template-columns value, shared by every row. Use to align header and rows, such as \"auto repeat(4, 1fr) auto\"; avoid sizing cells one by one."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "columns",
                "defaultValue": "null"
            },
            "size": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiTableSize",
                    "resolved": "\"default\" | \"large\"",
                    "references": {
                        "UaiTableSize": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-table/uai-table.tsx",
                            "id": "src/components/uai-table/uai-table.tsx::UaiTableSize"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Row density shared by every data row inside the table: default or large. Use large for taller content; avoid mixing sizes within the same table."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "size",
                "defaultValue": "'default'"
            },
            "label": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Accessible name of the table. Use a short description of the data; pair with a visible title; avoid repeating the column names."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "label",
                "defaultValue": "null"
            }
        };
    }
    static get states() {
        return {
            "hasToolbar": {},
            "hasFooter": {}
        };
    }
    static get elementRef() { return "el"; }
}
