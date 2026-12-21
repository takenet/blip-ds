import { Host, h } from "@stencil/core";
/**
 * Title element for `UaiCardHeader` when composing with subcomponents.
 * Use inside `uai-card-header` (or pass `heading` directly to `uai-card`);
 * pair with `UaiCardSubtitle`; avoid long sentences that wrap onto multiple lines.
 *
 * @slot - Optional title content when `text` is not provided.
 */
export class UaiCardTitle {
    constructor() {
        /**
         * Text rendered as the card title.
         * Use a concise label; pair with `UaiCardHeader`; avoid duplicating the default slot content.
         */
        this.text = '';
    }
    render() {
        return (h(Host, { key: 'c26d24d5a2224d9c4313f667ca9ac9c1b49a784d' }, h("uai-typo", { key: '061ec9127db412b19b2011c2a33f7689492ea1a9', class: "card-title__text", variant: "title", tag: "h4", bold: "medium", margin: false }, this.text ? this.text : h("slot", null))));
    }
    static get is() { return "uai-card-title"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-card-title.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-card-title.css"]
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
                    "text": "Text rendered as the card title.\nUse a concise label; pair with `UaiCardHeader`; avoid duplicating the default slot content."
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
