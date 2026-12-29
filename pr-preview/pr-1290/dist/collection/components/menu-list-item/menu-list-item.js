import { Host, h } from "@stencil/core";
export class MenuListItem {
    render() {
        const color = this.color || 'currentColor';
        return (h(Host, { key: 'f5caacdb6c4dede1c1603d82fdeee2e3924bb765', role: "button" }, h("div", { key: '9d3936c0ec56059a784ee48e59d34b5a53907a15', class: "menu-list-item" }, h("bds-icon", { key: '998e51cb4916ca3b1d247c2a99b47329825c78e7', color: color, name: this.icon }), h("bds-typo", { key: '16484674c0b98c55866243f7103d88f6fe52f683', class: "menu-list-item__text", variant: "fs-10" }, h("slot", { key: 'edddbd5e8b6e0f55fbf5cf9d1e06560fd71b3c32' })))));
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
