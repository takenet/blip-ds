import { Host, h } from "@stencil/core";
import { warnDeprecated } from "../../utils/deprecation";
import { observeLabelledbyTargets, resolveLabelledbyText } from "../../utils/uai-a11y";
let progressBarIds = 0;
const clampPercent = (value) => {
    if (value === null || value === undefined || value === '')
        return 0;
    const numeric = typeof value === 'number' ? value : Number(value);
    if (Number.isNaN(numeric))
        return 0;
    if (numeric <= 0)
        return 0;
    if (numeric >= 100)
        return 100;
    return numeric;
};
/**
 * Horizontal progress indicator with safe bounds and accessible `progressbar` semantics.
 * Single visual defined by the UAI Figma: `sizing/2xs` track on `surface/background` with an `accent/ai-start` fill.
 * Use to communicate completion percentages or quota usage; pair with `text` or `aria-label` so screen readers announce what is progressing;
 * avoid using it to communicate critical status without accompanying text.
 *
 * @part track - The background track of the progress bar.
 * @part fill - The filled portion representing current progress.
 */
export class UaiProgressBar {
    constructor() {
        this.isRegression = false;
        this.labelledbyText = '';
        this.textId = `uai-progress-bar-text-${++progressBarIds}`;
        /**
         * Completion percentage clamped safely between 0 and 100 (`NaN` is treated as 0).
         * Use numeric progress values from 0 to 100; pair with `text` or `aria-label`; avoid passing unnormalized counts.
         */
        this.percent = 0;
        /**
         * Optional descriptive label rendered alongside the progress bar.
         * Use a short phrase such as `"64% concluído"`; pair with `percent`; avoid long explanations.
         */
        this.text = '';
        /**
         * Accessible name forwarded to the `progressbar` element when no visible `text` is used.
         * Use when `text` is omitted; pair with `percent`; avoid duplicating visible `text`.
         */
        this.ariaLabel = null;
        /**
         * External element ID(s) whose text is resolved as the accessible name of the `progressbar`.
         * Use when an external heading or label describes the bar; pair with valid IDs in the light DOM; avoid pointing to hidden empty nodes.
         */
        this.ariaLabelledby = null;
        /**
         * Selector attribute applied to the `progressbar` element for automated tests.
         * Use in automated test suites; pair with `role="progressbar"` queries; avoid styling by this attribute.
         */
        this.dataTest = null;
    }
    componentWillLoad() {
        if (this.size !== undefined) {
            warnDeprecated('uai-progress-bar', 'size', 'UAI Progress Bar uses a single track height (sizing/2xs).');
        }
        if (this.color !== undefined) {
            warnDeprecated('uai-progress-bar', 'color', 'UAI Progress Bar uses a single fill token (accent/ai-start); use text or uai-badge for status.');
        }
    }
    syncLabelledby() {
        var _a;
        (_a = this.stopObservingLabelledby) === null || _a === void 0 ? void 0 : _a.call(this);
        const ids = (this.ariaLabelledby || this.el.getAttribute('aria-labelledby') || '').trim();
        const update = () => {
            this.labelledbyText = resolveLabelledbyText(this.el, ids);
        };
        update();
        this.stopObservingLabelledby = observeLabelledbyTargets(this.el, ids, update);
    }
    connectedCallback() {
        this.syncLabelledby();
    }
    disconnectedCallback() {
        var _a;
        (_a = this.stopObservingLabelledby) === null || _a === void 0 ? void 0 : _a.call(this);
        this.stopObservingLabelledby = undefined;
    }
    handlePercentChange(newValue, oldValue) {
        const next = clampPercent(newValue);
        const previous = clampPercent(oldValue);
        this.isRegression = next < previous;
    }
    render() {
        const clamped = clampPercent(this.percent);
        const hasText = Boolean(this.text && this.text.trim().length > 0);
        const ariaLabel = (this.ariaLabel || this.el.getAttribute('aria-label') || '').trim();
        const ariaLabelledby = (this.ariaLabelledby || this.el.getAttribute('aria-labelledby') || '').trim();
        const resolvedAriaLabel = ariaLabel || this.labelledbyText || resolveLabelledbyText(this.el, ariaLabelledby);
        const resolvedLabelledby = !resolvedAriaLabel && hasText ? this.textId : '';
        return (h(Host, { key: 'b0e641c5d0db15543e6e36c81fa505f22e26d47d' }, h("div", { key: 'd24978974ff84fbe5bdfee17b9cb214132c29017', class: "progress", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": String(clamped), "aria-label": resolvedAriaLabel || undefined, "aria-labelledby": resolvedLabelledby || undefined, "data-test": this.dataTest }, h("div", { key: '8ee10a317b0256b8a75d7194e0cc467f9e6b2b24', class: "progress__track", part: "track" }, h("div", { key: 'cd53795c7a05272e1ab26ead815e7748eeb0b7a1', class: {
                progress__fill: true,
                'progress__fill--instant': this.isRegression,
            }, part: "fill", style: { width: `${clamped}%` } })), hasText && (h("p", { key: 'daa950c053a311f3ad19587b0457bc2f2202e973', id: this.textId, class: "progress__text" }, this.text)))));
    }
    static get is() { return "uai-progress-bar"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-progress-bar.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-progress-bar.css"]
        };
    }
    static get properties() {
        return {
            "percent": {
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
                    "text": "Completion percentage clamped safely between 0 and 100 (`NaN` is treated as 0).\nUse numeric progress values from 0 to 100; pair with `text` or `aria-label`; avoid passing unnormalized counts."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "percent",
                "defaultValue": "0"
            },
            "text": {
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
                    "text": "Optional descriptive label rendered alongside the progress bar.\nUse a short phrase such as `\"64% conclu\u00EDdo\"`; pair with `percent`; avoid long explanations."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "text",
                "defaultValue": "''"
            },
            "ariaLabel": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string | null",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Accessible name forwarded to the `progressbar` element when no visible `text` is used.\nUse when `text` is omitted; pair with `percent`; avoid duplicating visible `text`."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "aria-label",
                "defaultValue": "null"
            },
            "ariaLabelledby": {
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
                    "text": "External element ID(s) whose text is resolved as the accessible name of the `progressbar`.\nUse when an external heading or label describes the bar; pair with valid IDs in the light DOM; avoid pointing to hidden empty nodes."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "aria-labelledby",
                "defaultValue": "null"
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
                    "text": "Selector attribute applied to the `progressbar` element for automated tests.\nUse in automated test suites; pair with `role=\"progressbar\"` queries; avoid styling by this attribute."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "data-test",
                "defaultValue": "null"
            },
            "size": {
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
                    "tags": [{
                            "name": "deprecated",
                            "text": "UAI Progress Bar has a single height (`sizing/2xs`) defined in Figma; this prop has no effect."
                        }],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "size"
            },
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
                    "tags": [{
                            "name": "deprecated",
                            "text": "UAI Progress Bar uses a single semantic fill (`accent/ai-start`) defined in Figma; communicate status with `text` or `uai-badge` instead."
                        }],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "color"
            }
        };
    }
    static get states() {
        return {
            "isRegression": {},
            "labelledbyText": {}
        };
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "ariaLabelledby",
                "methodName": "syncLabelledby"
            }, {
                "propName": "percent",
                "methodName": "handlePercentChange"
            }];
    }
}
