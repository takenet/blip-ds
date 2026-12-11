import { Host, h } from "@stencil/core";
export class MenuListItem {
    render() {
        const color = this.color || 'currentColor';
        return (h(Host, { key: '559ca9f3cb22a6f60a5671079ba2356145a94778', role: "button" }, h("div", { key: 'cc061ee2671b09e5b059883ada61650d97048925', class: "menu-list-item" }, h("bds-icon", { key: '4ea42bd3e1c91748e4840b56b948f6ec42a8af0a', color: color, name: this.icon }), h("bds-typo", { key: 'ff760b57b585c873c7fdfa95aefd2b2c931714b0', class: "menu-list-item__text", variant: "fs-10" }, h("slot", { key: 'ddaf98094513909007eba49cdb74478adae15c9d' })))));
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
