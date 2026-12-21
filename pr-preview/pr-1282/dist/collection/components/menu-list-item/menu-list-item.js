import { Host, h } from "@stencil/core";
export class MenuListItem {
    render() {
        const color = this.color || 'currentColor';
        return (h(Host, { key: 'e0a355a7e23a8e4cb277860dfc5887c75c6b74e0', role: "button" }, h("div", { key: 'e1b01971ca059e4fd9c9452914122239f91ce848', class: "menu-list-item" }, h("bds-icon", { key: '6bf5e80e5e7f733b183f128a052616e1dab97fe1', color: color, name: this.icon }), h("bds-typo", { key: '9b51cad1190e428e00a41ac3f6c8d50244913c1f', class: "menu-list-item__text", variant: "fs-10" }, h("slot", { key: '2a22986eda5da88bcc4895b79dee26927772f0ef' })))));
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
