import { r as registerInstance, h, H as Host, g as getElement } from './index-DUwG7Zwx.js';
import { a as warnDeprecated } from './deprecation-DsUpqeCg.js';
import { o as observeLabelledbyTargets, r as resolveLabelledbyText } from './uai-a11y-ByKeBJfT.js';

const uaiProgressBarCss = () => `:host{display:block;width:100%}.progress{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;gap:var(--uai-spacing-xs, 0.5rem);width:100%}.progress__track{-webkit-box-sizing:border-box;box-sizing:border-box;width:100%;height:var(--uai-sizing-2xs, 0.5rem);border-radius:var(--uai-radius-2xl, 1.5rem);background-color:var(--uai-surface-background, #f2f3f3);overflow:hidden}.progress__fill{height:100%;border-radius:var(--uai-radius-2xl, 1.5rem);background-color:var(--uai-accent-ai-start, #0099ff);-webkit-transition:width var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:width var(--uai-duration-moderate, 200ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.progress__fill{-webkit-transition:none;transition:none}}.progress__fill{-webkit-animation:uai-chart-grow var(--uai-duration-loop, 800ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)) backwards;animation:uai-chart-grow var(--uai-duration-loop, 800ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)) backwards}@media (prefers-reduced-motion: reduce){.progress__fill{-webkit-animation:none;animation:none}}.progress__fill--instant{-webkit-transition:none;transition:none}.progress__text{margin:0;font-family:var(--uai-font-family-sans, Figtree);font-size:var(--uai-body-base-font-size, 0.875rem);line-height:var(--uai-body-base-line-height, 1.375rem);font-weight:var(--uai-font-weight-regular, 400);letter-spacing:var(--uai-letter-spacing-normal, 0px);color:var(--uai-content-primary, #242729)}@-webkit-keyframes uai-chart-grow{from{width:0}}@keyframes uai-chart-grow{from{width:0}}`;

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
const UaiProgressBar = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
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
        return (h(Host, { key: '9aab3734929d548003f5e0b0eb8d0dfcb3b9b4f7' }, h("div", { key: 'cf3346956d8ecd6d8b9cf3be32b7ac5bb1090be0', class: "progress", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": String(clamped), "aria-label": resolvedAriaLabel || undefined, "aria-labelledby": resolvedLabelledby || undefined, "data-test": this.dataTest }, h("div", { key: '6394dd44642eef1fdce2025cf37a7c50b70be9b2', class: "progress__track", part: "track" }, h("div", { key: '7091049e3100c91eeec4351fa1133b646a76550b', class: {
                progress__fill: true,
                'progress__fill--instant': this.isRegression,
            }, part: "fill", style: { width: `${clamped}%` } })), hasText && (h("p", { key: '4d3e8f0d80025220f154b2f9fcc6798097ac383f', id: this.textId, class: "progress__text" }, this.text)))));
    }
    get el() { return getElement(this); }
    static get watchers() { return {
        "ariaLabelledby": [{
                "syncLabelledby": 0
            }],
        "percent": [{
                "handlePercentChange": 0
            }]
    }; }
};
UaiProgressBar.style = uaiProgressBarCss();

export { UaiProgressBar as uai_progress_bar };
