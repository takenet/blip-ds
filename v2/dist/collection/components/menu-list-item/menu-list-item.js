import { Host, h } from "@stencil/core";
export class MenuListItem {
    render() {
        const color = this.color || 'currentColor';
        return (h(Host, { key: 'c3cf8c98798d10a6671bcc6d0886c9effb370fea', role: "button" }, h("div", { key: '66cf61e8b0fdd7e805418ec62cf298eb7ef33d78', class: "menu-list-item" }, h("bds-icon", { key: '140f04e5fd115711a3b95e21685c91f02d8d08ed', color: color, name: this.icon }), h("bds-typo", { key: '67757a2b9b438461084c44f820749b5a1fc30ab7', class: "menu-list-item__text", variant: "fs-10" }, h("slot", { key: '68258d29f3d28bb6c059fa4697d6cf38e6405244' })))));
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
