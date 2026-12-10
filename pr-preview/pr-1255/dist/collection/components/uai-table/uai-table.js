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
        return (h(Host, { key: 'f48db6d97a078ffe04e886e198d7c12db78c6fd1', "data-size": size, style: this.columns ? { '--uai-table-columns': this.columns } : undefined }, h("div", { key: 'ad8f897f12231cd25e9c1d37fb5eb1ef04a413cd', class: { table__toolbar: true, 'table__toolbar--empty': !this.hasToolbar }, part: "toolbar" }, h("slot", { key: '464011a5a1ca1792cb7a914a555835d5bf57604a', name: "toolbar", onSlotchange: this.onToolbarSlotChange })), h("div", { key: 'a59b24ca46369ec044ed61176f8ad036fc60905e', class: "table__scroll", part: "scroll", role: "table", "aria-label": this.label }, h("slot", { key: '6119f1289cac90603e555e7dacd032e84b7e4449' })), h("div", { key: '84c7015e50a7654b28c3af8d5e5ac41696829ecc', class: { table__footer: true, 'table__footer--empty': !this.hasFooter }, part: "footer" }, h("slot", { key: 'bf2d43de9cedfcbbaa48fc588c4ec455be4ca284', name: "footer", onSlotchange: this.onFooterSlotChange }))));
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
