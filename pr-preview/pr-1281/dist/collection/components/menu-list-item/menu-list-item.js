import { Host, h } from "@stencil/core";
export class MenuListItem {
    render() {
        const color = this.color || 'currentColor';
        return (h(Host, { key: '029054de6e1660125e681a76a7860c7ceff0fd4d', role: "button" }, h("div", { key: '2cf074549b3c265bd8383dc04ce9462a2e15748c', class: "menu-list-item" }, h("bds-icon", { key: '57881fdd610d9e132fca598fec65b3b9b9452612', color: color, name: this.icon }), h("bds-typo", { key: '38d0a656f8c9e3c2e23eaf97fd95271a98582228', class: "menu-list-item__text", variant: "fs-10" }, h("slot", { key: '4e0c1bb89b1adea70a6df2c32bde64e610485f57' })))));
    }
    static get is() { return "bds-menu-list-item"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["menu-list-item.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["menu-list-item.css"]
        };
    }
    static get properties() {
        return {
            "color": {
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
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "color"
            },
            "icon": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": true,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "used for add icon in input left. Uses the bds-icon component."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "icon"
            }
        };
    }
}
