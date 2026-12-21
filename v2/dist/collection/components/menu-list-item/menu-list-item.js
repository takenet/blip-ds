import { Host, h } from "@stencil/core";
export class MenuListItem {
    render() {
        const color = this.color || 'currentColor';
        return (h(Host, { key: '5c21acc8a66d1dd4475fc38602cc41392666b572', role: "button" }, h("div", { key: '17ec3c3022932c03776b77262cf4523500781b32', class: "menu-list-item" }, h("bds-icon", { key: 'e8f9952ab9c43e745a7f901f1e6d938d6f3696e0', color: color, name: this.icon }), h("bds-typo", { key: 'facd00597e4d565d3e6bedf6005468a70888ce9b', class: "menu-list-item__text", variant: "fs-10" }, h("slot", { key: '4c63f3c4944fec43d5e06a7d9428c4e99ac8187e' })))));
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
