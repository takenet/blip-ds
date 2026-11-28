import { Host, h } from "@stencil/core";
export class MenuListItem {
    render() {
        const color = this.color || 'currentColor';
        return (h(Host, { key: '4596ebb426435d78ab04ee3859b901710249db27', role: "button" }, h("div", { key: '8673a66469b63404fa09cd14bdb6cb3bc0620aad', class: "menu-list-item" }, h("bds-icon", { key: '29ec3a3a3b70a496920539ce6d0aa36a6ba3cdad', color: color, name: this.icon }), h("bds-typo", { key: '4fe0a8ada9318408656299162d484764d13bdde0', class: "menu-list-item__text", variant: "fs-10" }, h("slot", { key: '9a7eb64cffad5d7e6f850690608c4edc7c3fb466' })))));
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
