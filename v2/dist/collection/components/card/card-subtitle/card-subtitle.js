import { h } from "@stencil/core";
/**
 * @deprecated Use `uai-card-subtitle` instead.
 */
export class CardSubtitle {
    render() {
        return (h("bds-typo", { key: '8fd0ffc2e3282cc47fd868b8d94865af1b3ff0b1', variant: "fs-12", tag: "p", bold: "regular", margin: false }, this.text));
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
