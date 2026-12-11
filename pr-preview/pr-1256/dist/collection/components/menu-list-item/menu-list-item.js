import { Host, h } from "@stencil/core";
export class MenuListItem {
    render() {
        const color = this.color || 'currentColor';
        return (h(Host, { key: 'f07921d64a4e55d66aa6d31a9d26ca381ea86076', role: "button" }, h("div", { key: '793625c50c6e7f8773b79d206e481ad0626fbd54', class: "menu-list-item" }, h("bds-icon", { key: '0bfb54405f3040db8aa570b6a8a77be1a2009b2b', color: color, name: this.icon }), h("bds-typo", { key: 'f215ae5c17cdc7aa380dcb1bf2138f315b4ba843', class: "menu-list-item__text", variant: "fs-10" }, h("slot", { key: '845601289a22ba9599405cb39eb0b1f45d822685' })))));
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
