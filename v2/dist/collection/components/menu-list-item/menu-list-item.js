import { Host, h } from "@stencil/core";
export class MenuListItem {
    render() {
        const color = this.color || 'currentColor';
        return (h(Host, { key: '0b0cfb7101e2c53c7f563f0252e9539d643a9f48', role: "button" }, h("div", { key: '8450ada93941be3be049e1e5b7018eda88b78231', class: "menu-list-item" }, h("bds-icon", { key: 'c02558c7c52dbe244a202d526b83bc303a874219', color: color, name: this.icon }), h("bds-typo", { key: '651fb8a1a620cb8ffc64b6275f62fc4f1d0c9320', class: "menu-list-item__text", variant: "fs-10" }, h("slot", { key: '1e38c8566b004b7978a54174abb1886e2c88efb1' })))));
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
