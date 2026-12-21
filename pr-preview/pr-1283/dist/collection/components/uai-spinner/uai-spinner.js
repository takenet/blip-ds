import { Host, h } from "@stencil/core";
import { warnDeprecated, warnLegacyValue } from "../../utils/deprecation";
const TAG = 'uai-spinner';
const SIZES = ['extra-small', 'small', 'standard'];
const COLORS = ['main', 'light', 'content', 'positive', 'negative', 'current'];
const SHAPES = ['lines', 'ring'];
const LABELS = {
    pt_BR: 'Carregando',
    en_US: 'Loading',
    es_ES: 'Cargando',
};
const LANGUAGES = Object.keys(LABELS);
// Eight strokes around the center of a 24-unit box, from radius 5 to radius 10, every 45 degrees.
const LINES = [
    [12, 7, 12, 2],
    [15.54, 8.46, 19.07, 4.93],
    [17, 12, 22, 12],
    [15.54, 15.54, 19.07, 19.07],
    [12, 17, 12, 22],
    [8.46, 15.54, 4.93, 19.07],
    [7, 12, 2, 12],
    [8.46, 8.46, 4.93, 4.93],
];
const pick = (prop, value, allowed, fallback) => {
    if (allowed.includes(value))
        return value;
    if (value !== undefined && value !== null)
        warnLegacyValue(TAG, prop, value, fallback);
    return fallback;
};
/**
 * Loading indicator for a wait of unknown length. Replaces bds-loading-spinner with the same props, drawn in SVG
 * with UAI tokens. Use it inline next to a text, inside a button or badge, or centered in an area that is loading;
 * pair it with a visible text when the wait is long; avoid it for a known progress (use uai-progress-bar) or for
 * the layout of content that is loading (use uai-skeleton).
 *
 * @part spinner - The status element that holds the drawing and the accessible label.
 */
export class UaiSpinner {
    constructor() {
        /**
         * @deprecated Kept from bds-loading-spinner, where it never changed the drawing. Use color.
         */
        this.variant = 'primary';
        /**
         * Size: 'extra-small' (sizing/sm), 'small' (sizing/xl) or 'standard' (sizing/4xl, default, as in
         * bds-loading-spinner). Use 'extra-small' inline with text and in controls, 'standard' for an area that is loading;
         * pair with --uai-spinner-size to follow the size of an icon; avoid other values, which fall back to 'standard'.
         */
        this.size = 'standard';
        /**
         * Color: 'main' (content/primary, default), 'light' (action/primary/foreground, on a primary action), 'content'
         * (content/inverse, on surface/inverse), 'positive' (feedback/success), 'negative' (feedback/error) or 'current'
         * (the text color around it). Use 'current' inside buttons, badges and links; pair the others with the surface
         * they name; avoid status colors without a text that says the status.
         */
        this.color = 'main';
        /**
         * Drawing: 'lines' (default, eight strokes) or 'ring' (an arc, the bds-loading-spinner look). Use 'ring' inside
         * buttons and where a component already shows rings; pair 'ring' with --uai-spinner-track to show the full circle;
         * avoid mixing both drawings on the same screen.
         */
        this.shape = 'lines';
        /**
         * Language of the default label: 'pt_BR' (default), 'en_US' or 'es_ES'. Use the language of the interface; pair
         * with label to change the text; avoid other values, which fall back to 'pt_BR'.
         */
        this.language = 'pt_BR';
        /**
         * If true, the spinner is hidden from screen readers (no status role and no label). Use it when the parent
         * already says it is loading, such as a button with aria-busy or a visible "Salvando" text; avoid it when the
         * spinner is the only sign of the wait.
         */
        this.decorative = false;
        /**
         * Value of the data-test attribute of the status element. Use in automated tests; avoid styling by it.
         */
        this.dataTest = null;
        this.announce = false;
    }
    cancelAnnouncement() {
        if (this.frame !== undefined)
            cancelAnimationFrame(this.frame);
        this.frame = undefined;
        this.announce = false;
    }
    onDecorativeChange() {
        this.cancelAnnouncement();
    }
    disconnectedCallback() {
        this.cancelAnnouncement();
    }
    connectedCallback() {
        var _a;
        if ((_a = this.el.shadowRoot) === null || _a === void 0 ? void 0 : _a.querySelector('[role="status"]'))
            this.scheduleAnnouncement();
    }
    componentDidRender() {
        this.scheduleAnnouncement();
    }
    scheduleAnnouncement() {
        if (this.decorative || this.announce || this.frame !== undefined || typeof requestAnimationFrame === 'undefined')
            return;
        // Let the empty status reach the accessibility tree before changing its contents.
        this.frame = requestAnimationFrame(() => {
            this.frame = requestAnimationFrame(() => {
                this.frame = undefined;
                this.announce = true;
            });
        });
    }
    componentWillLoad() {
        if (this.variant && this.variant !== 'primary')
            warnDeprecated(TAG, 'variant', 'Use color.');
    }
    get labelText() {
        if (this.label)
            return this.label;
        return LABELS[pick('language', this.language, LANGUAGES, 'pt_BR')];
    }
    renderDrawing(shape) {
        return (h("svg", { class: "spinner__drawing", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" }, shape === 'ring'
            ? [
                h("circle", { class: "spinner__track", cx: "12", cy: "12", r: "10.5" }),
                h("circle", { class: "spinner__arc", cx: "12", cy: "12", r: "10.5", pathLength: "100" }),
            ]
            : LINES.map(([x1, y1, x2, y2]) => h("line", { class: "spinner__line", x1: x1, y1: y1, x2: x2, y2: y2 }))));
    }
    render() {
        const size = pick('size', this.size, SIZES, 'standard');
        const color = pick('color', this.color, COLORS, 'main');
        const shape = pick('shape', this.shape, SHAPES, 'lines');
        return (h(Host, { key: 'f946f5ac843ccefaa2f8297e130afa9086d02b5d', class: {
                [`uai-spinner--${size}`]: true,
                [`uai-spinner--color-${color}`]: true,
                [`uai-spinner--${shape}`]: true,
            }, "aria-hidden": this.decorative ? 'true' : null }, h("span", { key: 'c11e69863621137073448fdcaf184d7142489634', class: "spinner", part: "spinner", role: this.decorative ? null : 'status', "data-test": this.dataTest }, this.renderDrawing(shape), !this.decorative && h("span", { key: '4f777c02a81976f8adc63572e7937919892316eb', class: "spinner__label" }, this.announce ? this.labelText : ''))));
    }
    static get is() { return "uai-spinner"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-spinner.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-spinner.css"]
        };
    }
    static get properties() {
        return {
            "variant": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiSpinnerVariant",
                    "resolved": "\"delete\" | \"ghost\" | \"primary\" | \"secondary\" | \"tertiary\"",
                    "references": {
                        "UaiSpinnerVariant": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-spinner/uai-spinner.tsx",
                            "id": "src/components/uai-spinner/uai-spinner.tsx::UaiSpinnerVariant"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [{
                            "name": "deprecated",
                            "text": "Kept from bds-loading-spinner, where it never changed the drawing. Use color."
                        }],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "variant",
                "defaultValue": "'primary'"
            },
            "size": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiSpinnerSize",
                    "resolved": "\"extra-small\" | \"small\" | \"standard\"",
                    "references": {
                        "UaiSpinnerSize": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-spinner/uai-spinner.tsx",
                            "id": "src/components/uai-spinner/uai-spinner.tsx::UaiSpinnerSize"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Size: 'extra-small' (sizing/sm), 'small' (sizing/xl) or 'standard' (sizing/4xl, default, as in\nbds-loading-spinner). Use 'extra-small' inline with text and in controls, 'standard' for an area that is loading;\npair with --uai-spinner-size to follow the size of an icon; avoid other values, which fall back to 'standard'."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "size",
                "defaultValue": "'standard'"
            },
            "color": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiSpinnerColor",
                    "resolved": "\"content\" | \"current\" | \"light\" | \"main\" | \"negative\" | \"positive\"",
                    "references": {
                        "UaiSpinnerColor": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-spinner/uai-spinner.tsx",
                            "id": "src/components/uai-spinner/uai-spinner.tsx::UaiSpinnerColor"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Color: 'main' (content/primary, default), 'light' (action/primary/foreground, on a primary action), 'content'\n(content/inverse, on surface/inverse), 'positive' (feedback/success), 'negative' (feedback/error) or 'current'\n(the text color around it). Use 'current' inside buttons, badges and links; pair the others with the surface\nthey name; avoid status colors without a text that says the status."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "color",
                "defaultValue": "'main'"
            },
            "shape": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiSpinnerShape",
                    "resolved": "\"lines\" | \"ring\"",
                    "references": {
                        "UaiSpinnerShape": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-spinner/uai-spinner.tsx",
                            "id": "src/components/uai-spinner/uai-spinner.tsx::UaiSpinnerShape"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Drawing: 'lines' (default, eight strokes) or 'ring' (an arc, the bds-loading-spinner look). Use 'ring' inside\nbuttons and where a component already shows rings; pair 'ring' with --uai-spinner-track to show the full circle;\navoid mixing both drawings on the same screen."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "shape",
                "defaultValue": "'lines'"
            },
            "label": {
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
                    "text": "Accessible name announced by screen readers. Defaults to \"Carregando\", \"Loading\" or \"Cargando\" by language. Use\nwhat is loading (\"Carregando pedidos\"); pair with language; avoid it with decorative."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "label"
            },
            "language": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiSpinnerLanguage",
                    "resolved": "\"en_US\" | \"es_ES\" | \"pt_BR\"",
                    "references": {
                        "UaiSpinnerLanguage": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-spinner/uai-spinner.tsx",
                            "id": "src/components/uai-spinner/uai-spinner.tsx::UaiSpinnerLanguage"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Language of the default label: 'pt_BR' (default), 'en_US' or 'es_ES'. Use the language of the interface; pair\nwith label to change the text; avoid other values, which fall back to 'pt_BR'."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "language",
                "defaultValue": "'pt_BR'"
            },
            "decorative": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "If true, the spinner is hidden from screen readers (no status role and no label). Use it when the parent\nalready says it is loading, such as a button with aria-busy or a visible \"Salvando\" text; avoid it when the\nspinner is the only sign of the wait."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "decorative",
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
                    "text": "Value of the data-test attribute of the status element. Use in automated tests; avoid styling by it."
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
            "announce": {}
        };
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "decorative",
                "methodName": "onDecorativeChange"
            }];
    }
}
