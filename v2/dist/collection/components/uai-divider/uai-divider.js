import { Host, h } from "@stencil/core";
import { warnLegacyValue } from "../../utils/deprecation";
const TAG = 'uai-divider';
const ORIENTATIONS = ['horizontal', 'vertical'];
const STYLE_TYPES = ['solid', 'dashed', 'dotted'];
/**
 * Visual separator between content sections using semantic UAI border tokens.
 * Preserves the bds-divider orientation and styleType contract. Wrap the app in UaiThemeProvider.
 *
 * @part line - The semantic separator element.
 */
export class UaiDivider {
    constructor() {
        /** Line style: 'solid' (default), 'dashed' or 'dotted'. */
        this.styleType = 'solid';
        /** Separator direction: 'horizontal' (default) or 'vertical'. */
        this.orientation = 'horizontal';
        /** Marks the separator as purely decorative (aria-hidden="true") when true. */
        this.decorative = true;
        /** Test selector applied to the separator line. */
        this.dataTest = null;
    }
    get resolvedOrientation() {
        if (ORIENTATIONS.includes(this.orientation))
            return this.orientation;
        warnLegacyValue(TAG, 'orientation', this.orientation, 'horizontal');
        return 'horizontal';
    }
    get resolvedStyleType() {
        if (STYLE_TYPES.includes(this.styleType))
            return this.styleType;
        warnLegacyValue(TAG, 'styleType', this.styleType, 'solid');
        return 'solid';
    }
    render() {
        const orientation = this.resolvedOrientation;
        const styleType = this.resolvedStyleType;
        return (h(Host, { key: '1259f7dd9dc4bdc4af48414c46659e5096592259', class: {
                [`uai-divider--${orientation}`]: true,
            } }, h("hr", { key: 'da299af81b1b463ae46fe0b911898327b9cec36c', part: "line", class: {
                divider: true,
                [`divider--${orientation}`]: true,
                [`divider--${styleType}`]: true,
            }, role: this.decorative ? undefined : 'separator', "aria-orientation": this.decorative ? undefined : orientation, "aria-hidden": this.decorative ? 'true' : undefined, "data-test": this.dataTest })));
    }
    static get is() { return "uai-divider"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-divider.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-divider.css"]
        };
    }
    static get properties() {
        return {
            "styleType": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiDividerStyleType",
                    "resolved": "\"dashed\" | \"dotted\" | \"solid\"",
                    "references": {
                        "UaiDividerStyleType": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-divider/uai-divider.tsx",
                            "id": "src/components/uai-divider/uai-divider.tsx::UaiDividerStyleType"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Line style: 'solid' (default), 'dashed' or 'dotted'."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "style-type",
                "defaultValue": "'solid'"
            },
            "orientation": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiDividerOrientation",
                    "resolved": "\"horizontal\" | \"vertical\"",
                    "references": {
                        "UaiDividerOrientation": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-divider/uai-divider.tsx",
                            "id": "src/components/uai-divider/uai-divider.tsx::UaiDividerOrientation"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Separator direction: 'horizontal' (default) or 'vertical'."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "orientation",
                "defaultValue": "'horizontal'"
            },
            "decorative": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Marks the separator as purely decorative (aria-hidden=\"true\") when true."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "decorative",
                "defaultValue": "true"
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
                    "text": "Test selector applied to the separator line."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "data-test",
                "defaultValue": "null"
            }
        };
    }
}
