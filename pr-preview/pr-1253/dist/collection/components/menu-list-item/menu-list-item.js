import { Host, h } from "@stencil/core";
export class MenuListItem {
    render() {
        const color = this.color || 'currentColor';
        return (h(Host, { key: '9fc548aeec1f6514e43afe7b1fee8dc5790a8e8b', role: "button" }, h("div", { key: '26835de3f607f589a39defbbff3942a61d168f4e', class: "menu-list-item" }, h("bds-icon", { key: 'c6aa53026c8cc4fe79c579002686dfa53fb85dd5', color: color, name: this.icon }), h("bds-typo", { key: 'd775ae7497cdbfa4245c9b19926947558ac2ae69', class: "menu-list-item__text", variant: "fs-10" }, h("slot", { key: 'dcb87335062beae5d74adcfee4ddc47cdabcca95' })))));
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
