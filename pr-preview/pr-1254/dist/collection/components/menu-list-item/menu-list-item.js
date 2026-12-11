import { Host, h } from "@stencil/core";
export class MenuListItem {
    render() {
        const color = this.color || 'currentColor';
        return (h(Host, { key: '702af7708a41480affa330461ddc9a8ec607a791', role: "button" }, h("div", { key: '01ae9fd8c481d1b1c96465cb388190adc7293507', class: "menu-list-item" }, h("bds-icon", { key: 'a2b835a03d330bfc77cc55836ee7afdcbbfd34b9', color: color, name: this.icon }), h("bds-typo", { key: '01cf62460c32ddf6850fc5e178e3a770eaa80ef9', class: "menu-list-item__text", variant: "fs-10" }, h("slot", { key: 'e27520c1976e0897a6b25154e9f0c409cff62dae' })))));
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
