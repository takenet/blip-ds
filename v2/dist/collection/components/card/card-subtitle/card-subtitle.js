import { h } from "@stencil/core";
/**
 * @deprecated Use `uai-card-subtitle` instead.
 */
export class CardSubtitle {
    render() {
        return (h("bds-typo", { key: '5fd6e6d4ba71cec4766fd39c4569e7b5cd6603d9', variant: "fs-12", tag: "p", bold: "regular", margin: false }, this.text));
    }
    static get is() { return "bds-card-subtitle"; }
    static get encapsulation() { return "shadow"; }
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
                    "text": "Set the card subtitle."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "text"
            }
        };
    }
}
