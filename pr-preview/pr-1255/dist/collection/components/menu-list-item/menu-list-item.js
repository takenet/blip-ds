import { Host, h } from "@stencil/core";
export class MenuListItem {
    render() {
        const color = this.color || 'currentColor';
        return (h(Host, { key: '6d93b776b3acc240fdd465ac4e507c35c988ee4c', role: "button" }, h("div", { key: '1dc235ab9ccd62a8ee554830e9c543f6f6532706', class: "menu-list-item" }, h("bds-icon", { key: 'bd0b4d4a82f6b589f23a6da7900e3a7ec1797e61', color: color, name: this.icon }), h("bds-typo", { key: '13093e10582b49069bc05046e92caa5245a60309', class: "menu-list-item__text", variant: "fs-10" }, h("slot", { key: '3816ff007cd9b541e3f0b9eaac61ce1d4fecdf77' })))));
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
