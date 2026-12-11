import { Host, h } from "@stencil/core";
import { warnLegacyValue } from "../../utils/deprecation";
const COLORS = ['system', 'outline', 'info', 'success', 'warning', 'danger', 'disabled'];
const VARIANTS = ['filled', 'outline'];
const SIZES = ['sm', 'md'];
/**
 * Small passive label that categorizes or tags an item. Use for short keywords or statuses;
 * pair with a text label; avoid using color alone to convey meaning or using it as an action.
 *
 * @slot - The chip text.
 * @part chip - The chip container.
 */
export class UaiChipTag {
    constructor() {
        /** Semantic color: system, outline, info, success, warning, danger or disabled. Use for status; pair with the text; avoid arbitrary colors. The legacy default value maps to system. */
        this.color = 'system';
        /** Visual treatment: filled (soft/solid surface) or outline (transparent surface with semantic border). Use outline for lower visual weight; pair with color; avoid mixing styles arbitrarily in one table column. */
        this.variant = 'filled';
        /** Vertical density: sm (compact) or md (short). Use md when the tag stands alone or pairs with larger controls; avoid mixing sizes in the same list. */
        this.size = 'sm';
        /** Test selector on the chip. Use for automation; pair with semantic queries. Avoid styling by it. */
        this.dataTest = null;
    }
    resolveColor() {
        if (this.color === 'default')
            return 'system';
        const known = COLORS.find((candidate) => candidate === this.color);
        if (known)
            return known;
        warnLegacyValue('uai-chip-tag', 'color', this.color, 'system');
        return 'system';
    }
    resolveVariant() {
        const known = VARIANTS.find((candidate) => candidate === this.variant);
        if (known)
            return known;
        warnLegacyValue('uai-chip-tag', 'variant', this.variant, 'filled');
        return 'filled';
    }
    resolveSize() {
        const known = SIZES.find((candidate) => candidate === this.size);
        if (known)
            return known;
        warnLegacyValue('uai-chip-tag', 'size', this.size, 'sm');
        return 'sm';
    }
    render() {
        const color = this.resolveColor();
        const variant = this.resolveVariant();
        const size = this.resolveSize();
        const isMd = size === 'md';
        return (h(Host, { key: '19245bebda8a22f9df58265bf6bcde527f8a3d91' }, h("div", { key: '4e6ff35bdfaec4a2ff8af73aef9d497a53f90e98', class: {
                chip: true,
                [`chip--${color}`]: true,
                [`chip--variant-${variant}`]: true,
                [`chip--size-${size}`]: true,
            }, part: "chip", "data-test": this.dataTest }, this.icon && h("uai-icon", { key: '4463359983971e3906ccde2c2dc9b14c48fc9c19', class: "chip__icon", size: isMd ? 'small' : 'x-small', name: this.icon }), h("uai-typo", { key: 'f108b170fd1a3b587f8452da9438d506770a6c7b', class: "chip__text", tag: "span", variant: isMd ? 'body-base' : 'caption', bold: isMd ? 'medium' : undefined, margin: false, noWrap: true }, h("slot", { key: 'c12863a8a562197d78d18074a477a323371b77a3' })))));
    }
    static get is() { return "uai-chip-tag"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-chip-tag.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-chip-tag.css"]
        };
    }
    static get properties() {
        return {
            "icon": {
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
                    "text": "Icon name shown before the text. Use to reinforce the meaning; pair with the text; avoid decorative icons."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "icon"
            },
            "color": {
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
                    "text": "Semantic color: system, outline, info, success, warning, danger or disabled. Use for status; pair with the text; avoid arbitrary colors. The legacy default value maps to system."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "color",
                "defaultValue": "'system'"
            },
            "variant": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiChipTagVariant",
                    "resolved": "\"filled\" | \"outline\"",
                    "references": {
                        "UaiChipTagVariant": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-chip-tag/uai-chip-tag.tsx",
                            "id": "src/components/uai-chip-tag/uai-chip-tag.tsx::UaiChipTagVariant"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Visual treatment: filled (soft/solid surface) or outline (transparent surface with semantic border). Use outline for lower visual weight; pair with color; avoid mixing styles arbitrarily in one table column."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "variant",
                "defaultValue": "'filled'"
            },
            "size": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiChipTagSize",
                    "resolved": "\"md\" | \"sm\"",
                    "references": {
                        "UaiChipTagSize": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-chip-tag/uai-chip-tag.tsx",
                            "id": "src/components/uai-chip-tag/uai-chip-tag.tsx::UaiChipTagSize"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Vertical density: sm (compact) or md (short). Use md when the tag stands alone or pairs with larger controls; avoid mixing sizes in the same list."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "size",
                "defaultValue": "'sm'"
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
                    "text": "Test selector on the chip. Use for automation; pair with semantic queries. Avoid styling by it."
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
