import { Host, h } from "@stencil/core";
export class MenuListItem {
    render() {
        const color = this.color || 'currentColor';
        return (h(Host, { key: 'eb335b174fc3e6c5edb0a778c9bed449757f9cb2', role: "button" }, h("div", { key: '06e59f00c2da40a9819d73e6cdcad3fad9f9fa70', class: "menu-list-item" }, h("bds-icon", { key: '5a440dc88bcc342cdabd012dfde934499c953616', color: color, name: this.icon }), h("bds-typo", { key: 'a8977c03a063ede78c7971ef5181b8287ad5820a', class: "menu-list-item__text", variant: "fs-10" }, h("slot", { key: '3aa915ab6590c422a4f3e3bfc976c9f8165b3667' })))));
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
