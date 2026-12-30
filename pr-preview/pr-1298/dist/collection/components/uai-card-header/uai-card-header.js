import { Host, h } from "@stencil/core";
import { warnLegacyValue } from "../../utils/deprecation";
const ALIGNS = [
    'flex-start',
    'center',
    'flex-end',
    'space-between',
    'space-around',
    'space-evenly',
];
/**
 * Header container for `UaiCard` when composing with subcomponents.
 * Use inside `uai-card` (or prefer `heading`/`description` and `slot="actions"` directly on `uai-card`);
 * pair with `UaiCardTitle` and `UaiCardSubtitle`; avoid using outside a card context.
 *
 * @slot - Header elements such as `uai-card-title`, `uai-card-subtitle`, and action buttons.
 */
export class UaiCardHeader {
    constructor() {
        /**
         * Horizontal distribution of children inside the header.
         * Use `space-between` for title + actions or `flex-start` for stacked headings; pair with `UaiCardTitle`; avoid invalid CSS alignment values.
         */
        this.align = 'space-between';
    }
    componentWillLoad() {
        var _a, _b;
        if (((_b = (_a = this.el) === null || _a === void 0 ? void 0 : _a.parentElement) === null || _b === void 0 ? void 0 : _b.tagName) === 'UAI-CARD' && !this.el.hasAttribute('slot')) {
            this.el.setAttribute('slot', 'header');
        }
    }
    resolveAlign() {
        var _a;
        const candidate = (_a = this.align) !== null && _a !== void 0 ? _a : 'space-between';
        if (ALIGNS.includes(candidate))
            return candidate;
        warnLegacyValue('uai-card-header', 'align', candidate, 'space-between');
        return 'space-between';
    }
    render() {
        const align = this.resolveAlign();
        return (h(Host, { key: '2bfc30cb8fdf03889497d71f24dd46462b90cfe6' }, h("uai-grid", { key: 'bd2a2b8340cb3e32483b5a44713e58eb25ac49a0', xxs: "12", direction: "row", gap: "1", justifyContent: align, alignItems: "center" }, h("slot", { key: '05a61a8fcacab0df5910b22f9fb2c27b464ac859' }))));
    }
    static get is() { return "uai-card-header"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-card-header.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-card-header.css"]
        };
    }
    static get properties() {
        return {
            "align": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiCardJustifyContent",
                    "resolved": "\"center\" | \"flex-end\" | \"flex-start\" | \"space-around\" | \"space-between\" | \"space-evenly\"",
                    "references": {
                        "UaiCardJustifyContent": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-card-header/uai-card-header.tsx",
                            "id": "src/components/uai-card-header/uai-card-header.tsx::UaiCardJustifyContent"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Horizontal distribution of children inside the header.\nUse `space-between` for title + actions or `flex-start` for stacked headings; pair with `UaiCardTitle`; avoid invalid CSS alignment values."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "align",
                "defaultValue": "'space-between'"
            }
        };
    }
    static get elementRef() { return "el"; }
}
