import { Host, h } from "@stencil/core";
export class MenuListItem {
    render() {
        const color = this.color || 'currentColor';
        return (h(Host, { key: '6820d285914de61c5602bf8572f82fb51258faab', role: "button" }, h("div", { key: 'cccaabcabed45962a1a26ffbd10c919bad0ea8c7', class: "menu-list-item" }, h("bds-icon", { key: 'bb917ac55322b3e0c8f38035193d8a7f4a655fe0', color: color, name: this.icon }), h("bds-typo", { key: '7daef817ff39ee7c5891060f9437d798b114cb4c', class: "menu-list-item__text", variant: "fs-10" }, h("slot", { key: '3e677341f7dc6bdfbc45595a773c449dc532be81' })))));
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
