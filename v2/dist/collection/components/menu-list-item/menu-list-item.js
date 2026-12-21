import { Host, h } from "@stencil/core";
export class MenuListItem {
    render() {
        const color = this.color || 'currentColor';
        return (h(Host, { key: 'd27565f8bb3f5b8f8ad26568dc9c5ef395153b18', role: "button" }, h("div", { key: '6744cbe2cb2e933e47e4742f805a1ab9e0c7ba5d', class: "menu-list-item" }, h("bds-icon", { key: '425299ed396d2cd157d5bbae4a2549bd9ac96598', color: color, name: this.icon }), h("bds-typo", { key: 'c8428275bd3b68976cb56a1951bf200a87d3238b', class: "menu-list-item__text", variant: "fs-10" }, h("slot", { key: '22b2f2188dda96025d609a16058564578b8f3ea5' })))));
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
