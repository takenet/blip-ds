var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s)
        if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
            t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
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
// Twelve strokes around the center of a 24-unit box, from radius 6 to radius 11, every 30 degrees. The opacity grows
// clockwise up to the leading stroke, so the rotation leaves a fading trail.
const LINE_COUNT = 12;
const LINES = Array.from({ length: LINE_COUNT }, (_, index) => {
    const angle = (index * 2 * Math.PI) / LINE_COUNT;
    const round = (value) => Math.round(value * 100) / 100;
    return {
        x1: round(12 + 6 * Math.sin(angle)),
        y1: round(12 - 6 * Math.cos(angle)),
        x2: round(12 + 11 * Math.sin(angle)),
        y2: round(12 - 11 * Math.cos(angle)),
        opacity: round(0.1 + (0.9 * index) / (LINE_COUNT - 1)),
    };
});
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
 * pair it with a visible text when the wait is long; avoid it for a known progress (use uai-progress-bar) unless the
 * percentage is a text beside it, as in uai-upload, or for the layout of content that is loading (use uai-skeleton).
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
         * Drawing: 'lines' (default, twelve strokes that fade behind the leading one) or 'ring' (an arc, the
         * bds-loading-spinner look). Use 'ring' inside buttons and where a component already shows rings; pair 'ring' with
         * --uai-spinner-track to show the full circle; avoid mixing both drawings on the same screen.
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
            : LINES.map((_a) => {
                var { opacity } = _a, line = __rest(_a, ["opacity"]);
                return h("line", Object.assign({ class: "spinner__line" }, line, { "stroke-opacity": opacity }));
            })));
    }
    render() {
        const size = pick('size', this.size, SIZES, 'standard');
        const color = pick('color', this.color, COLORS, 'main');
        const shape = pick('shape', this.shape, SHAPES, 'lines');
        return (h(Host, { key: '7bc05297730f581bfb83449fda9149530f881854', class: {
                [`uai-spinner--${size}`]: true,
                [`uai-spinner--color-${color}`]: true,
                [`uai-spinner--${shape}`]: true,
            }, "aria-hidden": this.decorative ? 'true' : null }, h("span", { key: '2b4fafcd66f302473bad9de812d026e22559e0f9', class: "spinner", part: "spinner", role: this.decorative ? null : 'status', "data-test": this.dataTest }, this.renderDrawing(shape), !this.decorative && h("span", { key: 'c838f350e996f5f558988e5056c4a4c834447964', class: "spinner__label" }, this.announce ? this.labelText : ''))));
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
                    "text": "Drawing: 'lines' (default, twelve strokes that fade behind the leading one) or 'ring' (an arc, the\nbds-loading-spinner look). Use 'ring' inside buttons and where a component already shows rings; pair 'ring' with\n--uai-spinner-track to show the full circle; avoid mixing both drawings on the same screen."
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
