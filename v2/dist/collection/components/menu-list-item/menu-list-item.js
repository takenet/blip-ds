import { Host, h } from "@stencil/core";
export class MenuListItem {
    render() {
        const color = this.color || 'currentColor';
        return (h(Host, { key: 'a12c7d5062430addd4eebce1def6d46610414fc9', role: "button" }, h("div", { key: 'ea40809812b5f0b35850a639d71aee54a353e257', class: "menu-list-item" }, h("bds-icon", { key: '67acdb12f16d80691f1701ebbfbc7746b1cae864', color: color, name: this.icon }), h("bds-typo", { key: '6ccfc464afc1abb0bb0faef7b0d8aa3d7419bd16', class: "menu-list-item__text", variant: "fs-10" }, h("slot", { key: '52640e8b4c2884cf4bb16a237a3917b773801b71' })))));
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
