import { Host, h } from "@stencil/core";
import { warnLegacyValue } from "../../utils/deprecation";
import { linkRel } from "../../utils/link-rel";
const COLORS = ['system', 'outline', 'info', 'success', 'warning', 'danger', 'disabled'];
const VARIANTS = ['filled', 'outline'];
const SIZES = ['sm', 'md'];
/**
 * Small label that categorizes or tags an item. Use for short keywords or statuses; pair with a text label; avoid using
 * color alone to convey meaning. Passive by default; with `clickable` (or `href`) it is also an action that leads to what
 * it names (a destination, a filter): a native button (or link) inside, with the focus ring, Enter and Space, and `uaiClick`.
 *
 * @slot - The chip text.
 * @part chip - The chip container: a `div`, or the native `button` (clickable) or `a` (href).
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
        /**
         * If true, the chip is an action: a native button inside, with the focus ring, Enter and Space, and `uaiClick`. Use when the
         * chip leads to what it names (go to a destination, apply a filter); pair with a label that says where it goes; avoid it for
         * passive labels and for actions that need a full button.
         */
        this.clickable = false;
        /** Address the chip leads to: it renders a native link (`a`) and is an action too. Use for navigation; pair with the text; avoid it for in-page actions (use clickable). */
        this.href = null;
        /** Where the link opens, such as `_blank` for another tab. Only with href. */
        this.target = null;
        /** Relationship of the link to the page it leads to. Only with href; `noopener` is added with target `_blank` (any case). */
        this.rel = null;
        /** If true, the clickable chip (or link) is disabled: no uaiClick, no navigation, the disabled look. Only with clickable or href. */
        this.disabled = false;
        /** Accessible name of the action, when the text alone does not say where it goes. Only with clickable or href. */
        this.ariaLabel = null;
        this.handleClick = (ev) => {
            if (this.inactive) {
                ev.preventDefault();
                ev.stopPropagation();
                return;
            }
            this.uaiClick.emit(ev);
        };
    }
    /** Disabled by the prop or by the disabled color: it looks disabled, so it acts disabled (no focus, no uaiClick). */
    get inactive() {
        return this.disabled || this.resolveColor() === 'disabled';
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
        const interactive = this.clickable || !!this.href;
        const inactive = this.inactive;
        const classes = {
            chip: true,
            [`chip--${color}`]: true,
            [`chip--variant-${variant}`]: true,
            [`chip--size-${size}`]: true,
            'chip--interactive': interactive,
            'chip--inactive': interactive && inactive,
        };
        const content = [
            this.icon && h("uai-icon", { class: "chip__icon", size: isMd ? 'small' : 'x-small', name: this.icon }),
            h("uai-typo", { class: "chip__text", tag: "span", variant: isMd ? 'body-base' : 'caption', bold: isMd ? 'medium' : undefined, margin: false, noWrap: true }, h("slot", null)),
        ];
        if (this.href) {
            // A link: no address while disabled (it does not navigate, and says so).
            const rel = linkRel(this.target, this.rel);
            return (h(Host, null, h("a", { class: classes, part: "chip", href: inactive ? undefined : this.href, target: inactive ? undefined : this.target || undefined, rel: inactive ? undefined : rel, role: inactive ? 'link' : undefined, "aria-disabled": inactive ? 'true' : undefined, "aria-label": this.ariaLabel || undefined, "data-test": this.dataTest, onClick: this.handleClick }, content)));
        }
        if (this.clickable) {
            return (h(Host, null, h("button", { class: classes, part: "chip", type: "button", disabled: inactive, "aria-label": this.ariaLabel || undefined, "data-test": this.dataTest, onClick: this.handleClick }, content)));
        }
        return (h(Host, null, h("div", { class: classes, part: "chip", "data-test": this.dataTest }, content)));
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
                    "text": "If true, the chip is an action: a native button inside, with the focus ring, Enter and Space, and `uaiClick`. Use when the\nchip leads to what it names (go to a destination, apply a filter); pair with a label that says where it goes; avoid it for\npassive labels and for actions that need a full button."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "clickable",
                "defaultValue": "false"
            },
            "href": {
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
                    "text": "Address the chip leads to: it renders a native link (`a`) and is an action too. Use for navigation; pair with the text; avoid it for in-page actions (use clickable)."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "href",
                "defaultValue": "null"
            },
            "target": {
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
                    "text": "Where the link opens, such as `_blank` for another tab. Only with href."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "target",
                "defaultValue": "null"
            },
            "rel": {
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
                    "text": "Relationship of the link to the page it leads to. Only with href; `noopener` is added with target `_blank` (any case)."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "rel",
                "defaultValue": "null"
            },
            "disabled": {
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
                    "text": "If true, the clickable chip (or link) is disabled: no uaiClick, no navigation, the disabled look. Only with clickable or href."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "disabled",
                "defaultValue": "false"
            },
            "ariaLabel": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Accessible name of the action, when the text alone does not say where it goes. Only with clickable or href."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "aria-label",
                "defaultValue": "null"
            }
        };
    }
    static get events() {
        return [{
                "method": "uaiClick",
                "name": "uaiClick",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the clickable chip (or link) is activated by a click, Enter or Space. Not emitted while disabled."
                },
                "complexType": {
                    "original": "MouseEvent",
                    "resolved": "MouseEvent",
                    "references": {
                        "MouseEvent": {
                            "location": "global",
                            "id": "global::MouseEvent"
                        }
                    }
                }
            }];
    }
}
