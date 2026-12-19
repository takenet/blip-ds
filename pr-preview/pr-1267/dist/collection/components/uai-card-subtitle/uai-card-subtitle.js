import { Host, h } from "@stencil/core";
/**
 * Subtitle element for `UaiCardHeader` when composing with subcomponents.
 * Use inside `uai-card-header` (or pass `description` directly to `uai-card`);
 * pair with `UaiCardTitle`; avoid using without a corresponding title.
 *
 * @slot - Optional subtitle content when `text` is not provided.
 */
export class UaiCardSubtitle {
    constructor() {
        /**
         * Text rendered as the card subtitle.
         * Use for secondary context such as timestamps or scope; pair with `UaiCardTitle`; avoid duplicating the default slot.
         */
        this.text = '';
    }
    render() {
        return (h(Host, { key: 'ebb92884a2062a9b440b5e200f201baf4e893f60' }, h("uai-typo", { key: 'e750e625daef73a3f4d19ab5a18e71160f7d6758', variant: "body-base", tag: "p", bold: "regular", margin: false }, this.text ? this.text : h("slot", null))));
    }
    static get is() { return "uai-card-subtitle"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-card-subtitle.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-card-subtitle.css"]
        };
    }
    static get properties() {
        return {
            "text": {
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
                    "text": "Text rendered as the card subtitle.\nUse for secondary context such as timestamps or scope; pair with `UaiCardTitle`; avoid duplicating the default slot."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "text",
                "defaultValue": "''"
            }
        };
    }
}
