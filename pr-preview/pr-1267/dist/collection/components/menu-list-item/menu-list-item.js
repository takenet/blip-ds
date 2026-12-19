import { Host, h } from "@stencil/core";
export class MenuListItem {
    render() {
        const color = this.color || 'currentColor';
        return (h(Host, { key: '1a68fa30fd2b1a0f598cb0107a4c1a28c1c26ac2', role: "button" }, h("div", { key: '35d5bfdfad294f8831bafcc8ca9c9353c2711204', class: "menu-list-item" }, h("bds-icon", { key: 'c91cbc0697e99e95cba7cec25ad3f29c7a9d1d16', color: color, name: this.icon }), h("bds-typo", { key: 'bb51b906ade8309a6a4feea235be8625b1790587', class: "menu-list-item__text", variant: "fs-10" }, h("slot", { key: '562892ccbf3c104a8cd9ed47b5f37e7fd1af185c' })))));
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
