import { h } from "@stencil/core";
/**
 * @deprecated Use uai-dialog with variant and heading props instead of bds-alert-header.
 */
export class AlertHeader {
    constructor() {
        /**
         * Variant. Entered as one of the variant. Can be one of:
         * 'system', 'error', 'warning', 'delete';
         */
        this.variant = 'system';
        /**
         * used for add icon the header. Uses the bds-icon component.
         */
        this.icon = null;
    }
    render() {
        return (h("div", { key: 'eb19f85c8a785daf3e3b5199a58177d371dd06b8', class: {
                alert__header: true,
                [`alert__header--${this.variant}`]: true,
            } }, this.icon && h("bds-icon", { key: '053b8574a8997b750cca6cc53a8d31c037fe4ee7', class: "color-icon", theme: "outline", size: "x-large", name: this.icon }), h("bds-typo", { key: '41d2fe09ba4af1a2b22a769a30481267233ba3fb', variant: "fs-16", bold: "bold" }, h("slot", { key: 'aee9ae56edf12f563950a18c4454cade3c10f590' }))));
    }
    static get is() { return "bds-alert-header"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["alert-header.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["alert-header.css"]
        };
    }
    static get properties() {
        return {
            "variant": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "AlertHeaderVariannt",
                    "resolved": "\"delete\" | \"error\" | \"system\" | \"warning\"",
                    "references": {
                        "AlertHeaderVariannt": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/alert/alert-header/alert-header.tsx",
                            "id": "src/components/alert/alert-header/alert-header.tsx::AlertHeaderVariannt"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Variant. Entered as one of the variant. Can be one of:\n'system', 'error', 'warning', 'delete';"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "variant",
                "defaultValue": "'system'"
            },
            "icon": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "used for add icon the header. Uses the bds-icon component."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "icon",
                "defaultValue": "null"
            }
        };
    }
}
