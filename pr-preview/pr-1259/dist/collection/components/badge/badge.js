import { h, Host } from "@stencil/core";
/**
 * @deprecated Use uai-badge with UaiThemeProvider for tokenized styling.
 */
export class Badge {
    constructor() {
        /**
         * State for keep the value of the type.
         */
        this.type = 'status';
        /**
         * Set the color of the component.
         */
        this.color = 'system';
        /**
         * Set the shape of the component.
         */
        this.shape = 'circle';
        /**
         * Set witch icon will be render inside the component.
         */
        this.icon = null;
        /**
         * If true, actived the pulse animation.
         */
        this.animation = false;
        /**
         * Data test is the prop to specifically test the component action object.
         */
        this.dataTest = null;
    }
    componentWillLoad() {
        if (this.icon === null && this.number) {
            this.type = 'number';
        }
        else if (!this.number && this.icon) {
            this.type = 'icon';
        }
        else if (this.number && this.icon) {
            this.type = 'number';
        }
        else if (this.number === 0) {
            this.type = 'empty';
        }
    }
    numberChanged(newNumber) {
        if (newNumber === 0) {
            this.type = 'empty';
        }
        else if (this.icon === null && newNumber !== null) {
            this.type = 'number';
        }
    }
    render() {
        return (h(Host, { key: '6620454c5107fb248de751fee0fbbbc719dd7597' }, h("div", { key: '9286570dc431b8f2ca0e336373b38137f17ccad8', class: {
                chip_badge: true,
                chip_size: this.number !== 0 ? true : false,
                [`chip_badge--${this.shape}`]: true,
                [`chip_badge--${this.color}`]: true,
            }, "data-test": this.dataTest }, this.type === 'status' && (h("div", { key: '1ad4d313a4bf51dc23aee71ddbfd4d8c1b6c0a20', class: {
                status: true,
                [`status--${this.shape}`]: true,
                [`color--${this.color}`]: true,
                [`status--circle-${this.animation}`]: true,
            } })), this.type === 'icon' && (h("div", { key: '4fc0bb5905483a19e59a5bfced4a10c82f83c367', class: { icon: true, [`icon--${this.shape}`]: true } }, h("div", { key: 'bd91efa6fccca094d45f87f63dee9de13d1d9577', class: { [`color--${this.color}`]: true, trim: true, [`trim-${this.animation}`]: true } }), h("bds-icon", { key: 'a9f45b111d84b68a80b52ec6eb00290e6c9deeb6', size: "xxx-small", name: this.icon }))), this.type === 'number' && (h("div", { key: '15a8aea7915683516844644bcf05247e419b2002', class: {
                number: true,
                [`color--${this.color}`]: true,
                [`number--${this.animation}`]: true,
            } }, h("bds-typo", { key: 'dc413a8a6005c7f9cbdae5f4ced3520acabba383', class: "number_text", variant: "fs-12", bold: "bold", margin: false }, this.number >= 999 ? '999+' : this.number))), this.type === 'empty' && (h("div", { key: '76588138dca48226c0b6dcec803381c0f3068d3e', class: {
                empty: true,
                [`color--${this.color}`]: true,
                [`empty--${this.shape}`]: true,
                [`empty--${this.animation}`]: true,
            } })))));
    }
    static get is() { return "bds-badge"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["badge.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["badge.css"]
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
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Set the color of the component."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "color",
                "defaultValue": "'system'"
            },
            "shape": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "Shape",
                    "resolved": "\"circle\" | \"polygon\" | \"square\" | \"triangle\" | \"triangle-reverse\"",
                    "references": {
                        "Shape": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/badge/badge.tsx",
                            "id": "src/components/badge/badge.tsx::Shape"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Set the shape of the component."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "shape",
                "defaultValue": "'circle'"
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
                    "text": "Set witch icon will be render inside the component."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "icon",
                "defaultValue": "null"
            },
            "number": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Set the text in shape circle. Is just alow numbers, but if the number pass 999 a symbol '+' will be render."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "number"
            },
            "animation": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "If true, actived the pulse animation."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "animation",
                "defaultValue": "false"
            },
            "dataTest": {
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
                    "text": "Data test is the prop to specifically test the component action object."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "data-test",
                "defaultValue": "null"
            }
        };
    }
    static get states() {
        return {
            "type": {}
        };
    }
    static get watchers() {
        return [{
                "propName": "number",
                "methodName": "numberChanged"
            }];
    }
}
