import { Host, h } from "@stencil/core";
export class MenuListItem {
    render() {
        const color = this.color || 'currentColor';
        return (h(Host, { key: 'd6c3b96bce7c3094fe5e134203c6bc0e015fbdb5', role: "button" }, h("div", { key: '5b1eb8a4e50cd92cde032e428861e86473e33b07', class: "menu-list-item" }, h("bds-icon", { key: 'aafbd2338d7264b238ea76e28a09329c86429182', color: color, name: this.icon }), h("bds-typo", { key: '653898ce4a2c423c5f507a80153751a43a431f86', class: "menu-list-item__text", variant: "fs-10" }, h("slot", { key: 'd7f3910e57cf5d4877bb384cafce774ca7a52468' })))));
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
