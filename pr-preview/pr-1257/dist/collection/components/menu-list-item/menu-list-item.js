import { Host, h } from "@stencil/core";
export class MenuListItem {
    render() {
        const color = this.color || 'currentColor';
        return (h(Host, { key: 'e1bd7cf040f7bae2944ddd434e4a89793a7ea63e', role: "button" }, h("div", { key: '6080d0d0f2308ca5d2c6f392b77dfaae24a9636a', class: "menu-list-item" }, h("bds-icon", { key: '662875bbb665a3bf4521b1103e7c7f6d0eefb37c', color: color, name: this.icon }), h("bds-typo", { key: '0ebf6f1d1033e88294fb3c8abcda99e5a7386894', class: "menu-list-item__text", variant: "fs-10" }, h("slot", { key: 'c71c6cfa8c69e91ff1ed64edd79a1b02b6aa7f15' })))));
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
