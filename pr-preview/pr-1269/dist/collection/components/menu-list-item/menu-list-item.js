import { Host, h } from "@stencil/core";
export class MenuListItem {
    render() {
        const color = this.color || 'currentColor';
        return (h(Host, { key: '2d9a9e20661ca8e745b11aed178e07b29879b66c', role: "button" }, h("div", { key: '8e38d268e7c1015548e97c0378ef80e1cfa0f20c', class: "menu-list-item" }, h("bds-icon", { key: 'b46873e578e44b561fb57abca721224b53c02329', color: color, name: this.icon }), h("bds-typo", { key: '8b9f68834bcccfedc92f81f56b613608f00e1c5c', class: "menu-list-item__text", variant: "fs-10" }, h("slot", { key: '3d891d84bf9f24aa376d72903094bd84d66bac10' })))));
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
