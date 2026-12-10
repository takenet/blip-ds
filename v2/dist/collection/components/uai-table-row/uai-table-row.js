import { Host, h } from "@stencil/core";
import { warnLegacyValue } from "../../utils/deprecation";
const VARIANTS = ['row', 'bar'];
const SIZES = ['default', 'large'];
const INTERACTIVE_TAGS = new Set([
    'a',
    'button',
    'input',
    'select',
    'textarea',
    'label',
    'uai-checkbox',
    'uai-button',
    'uai-icon-button',
    'uai-switch',
    'uai-radio',
    'uai-select',
    'uai-input',
]);
const INTERACTIVE_ROLES = new Set(['button', 'checkbox', 'link', 'menuitem', 'option', 'radio', 'switch', 'tab']);
const isInteractiveTarget = (event, host) => {
    var _a;
    const path = typeof event.composedPath === 'function' ? event.composedPath() : [event.target];
    for (const node of path) {
        if (node === host)
            break;
        const el = node;
        if (!el || typeof el.tagName !== 'string')
            continue;
        if (INTERACTIVE_TAGS.has(el.tagName.toLowerCase()) || INTERACTIVE_ROLES.has(((_a = el.getAttribute) === null || _a === void 0 ? void 0 : _a.call(el, 'role')) || '')) {
            return true;
        }
    }
    return false;
};
/**
 * Table row laid out on the columns of UaiTable. Use it for header, data and bulk-action rows; pair with
 * UaiTableCell or UaiTableTh; avoid nesting rows.
 *
 * @slot - UaiTableCell or UaiTableTh elements, or free content in the bar variant.
 */
export class UaiTableRow {
    constructor() {
        /** Marks the row as selected, sets aria-selected and applies the overlay/selected tint. Use when the row's selection control is checked; pair with that control; avoid using it as the only selection signal. */
        this.selected = false;
        /** Makes the whole row interactive: hover style, keyboard focus and Enter or Space activation. Use for rows that open details; clicks on nested controls (checkbox, buttons) do not trigger uaiRowClick. */
        this.clickable = false;
        /** Row appearance. row is a data or header row; bar is a full-width strip for bulk actions. Use bar above the rows; avoid bar for data. */
        this.variant = 'row';
        /** Row height density: default or large. Use large for taller multi-line content; pair with UaiTable size; avoid mixing sizes in the same table. */
        this.size = 'default';
        /** Test selector on the row. Use for automation; pair with semantic queries. Avoid styling by it. */
        this.dataTest = null;
        this.onClick = (event) => {
            if (!this.clickable || isInteractiveTarget(event, this.el))
                return;
            this.uaiRowClick.emit();
        };
        this.onKeyDown = (event) => {
            if (!this.clickable || event.target !== this.el)
                return;
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                this.el.click();
            }
        };
    }
    render() {
        const variant = VARIANTS.find((candidate) => candidate === this.variant) || 'row';
        if (variant !== this.variant)
            warnLegacyValue('uai-table-row', 'variant', this.variant, variant);
        const size = SIZES.find((candidate) => candidate === this.size) || 'default';
        if (size !== this.size)
            warnLegacyValue('uai-table-row', 'size', this.size, size);
        return (h(Host, { key: '8e2054aa4403002227b72f1d4792b0898759f383', role: "row", "aria-selected": this.selected ? 'true' : undefined, tabindex: this.clickable ? 0 : undefined, "data-size": size, "data-test": this.dataTest, onClick: this.onClick, onKeyDown: this.onKeyDown }, h("slot", { key: 'ba30932d3eb77e421f7610e44aa5fd0aaa8913dd' })));
    }
    static get is() { return "uai-table-row"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-table-row.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-table-row.css"]
        };
    }
    static get properties() {
        return {
            "selected": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Marks the row as selected, sets aria-selected and applies the overlay/selected tint. Use when the row's selection control is checked; pair with that control; avoid using it as the only selection signal."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "selected",
                "defaultValue": "false"
            },
            "clickable": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Makes the whole row interactive: hover style, keyboard focus and Enter or Space activation. Use for rows that open details; clicks on nested controls (checkbox, buttons) do not trigger uaiRowClick."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "clickable",
                "defaultValue": "false"
            },
            "variant": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiTableRowVariant",
                    "resolved": "\"bar\" | \"row\"",
                    "references": {
                        "UaiTableRowVariant": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-table-row/uai-table-row.tsx",
                            "id": "src/components/uai-table-row/uai-table-row.tsx::UaiTableRowVariant"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Row appearance. row is a data or header row; bar is a full-width strip for bulk actions. Use bar above the rows; avoid bar for data."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "variant",
                "defaultValue": "'row'"
            },
            "size": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiTableRowSize",
                    "resolved": "\"default\" | \"large\"",
                    "references": {
                        "UaiTableRowSize": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-table-row/uai-table-row.tsx",
                            "id": "src/components/uai-table-row/uai-table-row.tsx::UaiTableRowSize"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Row height density: default or large. Use large for taller multi-line content; pair with UaiTable size; avoid mixing sizes in the same table."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "size",
                "defaultValue": "'default'"
            },
            "dataTest": {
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
                    "text": "Test selector on the row. Use for automation; pair with semantic queries. Avoid styling by it."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "data-test",
                "defaultValue": "null"
            }
        };
    }
    static get events() {
        return [{
                "method": "uaiRowClick",
                "name": "uaiRowClick",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when a clickable row is activated by click, Enter or Space outside nested interactive controls (such as checkbox or action buttons)."
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }];
    }
    static get elementRef() { return "el"; }
}
