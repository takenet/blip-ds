'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiSliderCss = () => `:host{display:block;width:100%}.slider{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;gap:var(--uai-spacing-xs, 0.5rem);width:100%;font-family:var(--uai-font-family-sans, Figtree), sans-serif}.slider__header{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:justify;justify-content:space-between;gap:var(--uai-spacing-xs, 0.5rem);width:100%}.slider__header-label{color:var(--uai-content-primary, #242729);font-size:var(--uai-body-sm-font-size, 0.75rem);font-weight:var(--uai-font-weight-medium, 500);line-height:var(--uai-body-sm-line-height, 1.25rem)}.slider__header-value{color:var(--uai-content-secondary, #5f676d);font-family:var(--uai-font-family-mono, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace), monospace;font-size:var(--uai-caption-font-size, 0.75rem);font-weight:var(--uai-font-weight-regular, 400);line-height:var(--uai-caption-line-height, 1.25rem)}.slider__control{position:relative;display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;height:var(--uai-sizing-lg, 1.5rem)}.slider__track{position:relative;width:100%;height:var(--uai-sizing-2xs, 0.5rem);border-radius:var(--uai-radius-full, 624.9375rem);background-color:var(--uai-border-input, #adb4b8);pointer-events:none}.slider__range{position:absolute;top:0;bottom:0;border-radius:var(--uai-radius-full, 624.9375rem);background-color:var(--uai-action-primary-default, #242729);-webkit-transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.slider__range{-webkit-transition:none;transition:none}}.slider__thumb{position:absolute;top:50%;-webkit-box-sizing:border-box;box-sizing:border-box;width:var(--uai-sizing-md, 1.25rem);height:var(--uai-sizing-md, 1.25rem);border:var(--uai-border-width-thick, 2px) solid var(--uai-action-primary-default, #242729);border-radius:var(--uai-radius-full, 624.9375rem);background-color:var(--uai-surface-paper, #ffffff);-webkit-box-shadow:var(--uai-elevation-1, 0px 2px 8px -2px rgba(0, 0, 0, 0.16));box-shadow:var(--uai-elevation-1, 0px 2px 8px -2px rgba(0, 0, 0, 0.16));-webkit-transform:translate(-50%, -50%);transform:translate(-50%, -50%);pointer-events:none;-webkit-transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-box-shadow var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.slider__thumb{-webkit-transition:none;transition:none}}.slider__thumb::before{position:absolute;inset:calc(-1 * var(--uai-spacing-xs, 0.5rem));border-radius:var(--uai-radius-full, 624.9375rem);background-color:var(--uai-overlay-hover, rgba(0, 0, 0, 0.08));content:"";opacity:0;-webkit-transform:scale(0.75);transform:scale(0.75);pointer-events:none;-webkit-transition:opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.slider__thumb::before{-webkit-transition:none;transition:none}}.slider--hovered .slider__range,.slider--focused .slider__range{background-color:var(--uai-action-primary-hover, #181a1b)}.slider--hovered .slider__thumb,.slider--focused .slider__thumb--active{border-color:var(--uai-action-primary-hover, #181a1b)}.slider--hovered .slider__thumb::before,.slider--focused .slider__thumb--active::before{opacity:1;-webkit-transform:scale(1);transform:scale(1)}.slider__tooltip{position:absolute;bottom:calc(100% + var(--uai-spacing-xs, 0.5rem));left:50%;padding:var(--uai-spacing-2xs, 0.25rem) var(--uai-spacing-xs, 0.5rem);border-radius:var(--uai-radius-sm, 0.25rem);background-color:var(--uai-surface-inverse, #242729);color:var(--uai-content-inverse, #ffffff);font-size:var(--uai-caption-font-size, 0.75rem);font-weight:var(--uai-font-weight-medium, 500);line-height:var(--uai-caption-line-height, 1.25rem);-webkit-box-shadow:var(--uai-elevation-2, 0px 6px 16px -4px rgba(0, 0, 0, 0.16));box-shadow:var(--uai-elevation-2, 0px 6px 16px -4px rgba(0, 0, 0, 0.16));white-space:nowrap;-webkit-transform:translateX(-50%);transform:translateX(-50%);pointer-events:none}.slider__input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;-webkit-appearance:none;-moz-appearance:none;appearance:none}.slider--range .slider__input{pointer-events:none;z-index:1}.slider--range .slider__input.slider__input--top{z-index:2}.slider--range .slider__input::-webkit-slider-thumb{width:var(--uai-sizing-md, 1.25rem);height:var(--uai-sizing-md, 1.25rem);pointer-events:auto;cursor:pointer;-webkit-appearance:none;appearance:none}.slider--range .slider__input::-moz-range-thumb{width:var(--uai-sizing-md, 1.25rem);height:var(--uai-sizing-md, 1.25rem);pointer-events:auto;cursor:pointer}.slider__markers{position:relative;width:100%;height:var(--uai-sizing-2xs, 0.5rem)}.slider__tick{position:absolute;top:0;display:inline-block;width:0;height:var(--uai-sizing-2xs, 0.5rem);border-left:var(--uai-border-width-thick, 2px) solid var(--uai-content-disabled, #848e94);border-radius:var(--uai-radius-full, 624.9375rem);-webkit-transform:translateX(-50%);transform:translateX(-50%)}.slider__labels{position:relative;width:100%;height:var(--uai-sizing-md, 1.25rem)}.slider__step-label{position:absolute;top:0;color:var(--uai-content-secondary, #5f676d);font-size:var(--uai-caption-font-size, 0.75rem);font-weight:var(--uai-font-weight-regular, 400);line-height:var(--uai-caption-line-height, 1.25rem);white-space:nowrap;-webkit-transform:translateX(-50%);transform:translateX(-50%)}.slider__step-label--start{-webkit-transform:translateX(0);transform:translateX(0)}.slider__step-label--end{-webkit-transform:translateX(-100%);transform:translateX(-100%)}.slider--disabled .slider__input{cursor:not-allowed}.slider--disabled .slider__range{background-color:var(--uai-content-disabled, #848e94)}.slider--disabled .slider__thumb{border-color:var(--uai-content-disabled, #848e94);background-color:var(--uai-surface-muted, #f2f3f3);-webkit-box-shadow:none;box-shadow:none}.slider--disabled .slider__header-label,.slider--disabled .slider__header-value,.slider--disabled .slider__step-label{color:var(--uai-content-disabled, #848e94)}@media (forced-colors: active){.slider__track{border:var(--uai-border-width-default, 1px) solid ButtonText;background-color:Canvas;forced-color-adjust:none}.slider__range{background-color:Highlight}.slider__thumb{border-color:Highlight;background-color:Canvas}.slider--disabled .slider__range,.slider--disabled .slider__thumb{border-color:GrayText;background-color:GrayText}}`;

const SLIDER_LABELS = {
    pt_BR: { defaultLabel: 'Slider', min: 'mínimo', max: 'máximo' },
    en_US: { defaultLabel: 'Slider', min: 'minimum', max: 'maximum' },
    es_ES: { defaultLabel: 'Control deslizante', min: 'mínimo', max: 'máximo' },
};
const UaiSlider = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiChange = index.createEvent(this, "uaiChange");
        this.stepArray = [];
        this.singleValue = 0;
        this.rangeValues = [20, 80];
        this.activeThumb = 'end';
        this.isHovered = false;
        this.isFocused = false;
        /**
         * Step increment between selectable values.
         * Use a positive number for discrete intervals; defaults to 1.
         * Pair with min, max and markers when displaying discrete ticks.
         * Avoid zero or negative values.
         */
        this.step = 1;
        /**
         * Minimum selectable value of the slider.
         * Use together with max to establish the numeric scale.
         * Pair with step to control precision.
         * Avoid setting min greater than or equal to max.
         */
        this.min = 0;
        /**
         * Maximum selectable value of the slider.
         * Use together with min to establish the numeric scale.
         * Pair with step to control precision.
         * Avoid setting max less than or equal to min.
         */
        this.max = 100;
        /**
         * Displays discrete step tick marks below the rail.
         * Use when users benefit from visual anchors along the scale.
         * Pair with step or dataMarkers so tick count stays legible.
         * Avoid enabling on dense scales with dozens of steps.
         */
        this.markers = false;
        /**
         * Displays step labels below the rail.
         * Use with markers or dataMarkers to expose scale endpoints and steps.
         * Pair with concise text or numeric values to prevent wrapping.
         * Avoid long sentences inside step labels.
         */
        this.label = false;
        /**
         * Visual and interaction mode of the slider: "fill" (single thumb with active fill), "range" (two thumbs), or "no-linear" (single thumb without active fill).
         * Use "fill" for progressive quantities, "range" for min/max bounds, and "no-linear" for relative positions.
         * Pair "range" with a [start, end] tuple in value.
         * Avoid using "no-linear" when accumulated progress matters.
         */
        this.type = 'fill';
        /**
         * Disables pointer and keyboard interaction and applies disabled styling.
         * Use when the setting cannot be adjusted in the current context.
         * Pair with contextual helper copy explaining why the control is unavailable.
         * Avoid hiding critical current values when disabled.
         */
        this.disabled = false;
        /**
         * Displays a header row with headerLabel and the current formatted value above the rail.
         * Use to keep the setting name and live readout permanently visible.
         * Pair with headerLabel and optional valueText.
         * Avoid duplicating the same label externally when showHeader is active.
         */
        this.showHeader = false;
        /**
         * Visible title shown on the left side of the optional header row.
         * Use a short noun phrase naming the controlled parameter.
         * Pair with showHeader={true}.
         * Avoid omitting an accessible label when showHeader is false.
         */
        this.headerLabel = '';
        /**
         * Displays a floating value tooltip above the active thumb on hover or focus.
         * Use when users need precise feedback while dragging without a persistent header.
         * Pair with dataMarkers tooltips for qualitative scales.
         * Avoid enabling simultaneously with dense overlays above the rail.
         */
        this.showTooltip = false;
        /**
         * Accessible name for the slider when no visible headerLabel is provided.
         * Use a descriptive label identifying the controlled value for screen readers.
         * Pair with native form semantics when showHeader is false.
         * Avoid leaving the slider without either headerLabel or ariaLabel.
         */
        this.ariaLabel = null;
        /**
         * Language used for built-in accessible labels such as range minimum and maximum suffixes.
         * Use "pt_BR", "en_US", or "es_ES" to match the surrounding application locale.
         * Pair with type="range" or default fallback accessible names.
         * Avoid unsupported locale codes.
         */
        this.language = 'pt_BR';
        /**
         * Test selector forwarded as data-test on the primary range input.
         * Use in automated tests to locate the control reliably.
         * Pair with semantic queries whenever possible.
         * Avoid using dataTest for styling hooks.
         */
        this.dataTest = null;
        this.handleSingleInput = (event) => {
            if (this.disabled)
                return;
            const target = event.target;
            const next = this.clamp(Number(target.value));
            this.singleValue = next;
            this.value = next;
            const option = this.resolveStepOption(next);
            this.uaiChange.emit(option !== null && option !== void 0 ? option : next);
        };
        this.handleRangeInput = (thumb) => (event) => {
            if (this.disabled)
                return;
            const target = event.target;
            const raw = this.clamp(Number(target.value));
            const [curStart, curEnd] = this.rangeValues;
            const nextStart = thumb === 'start' ? Math.min(raw, curEnd) : curStart;
            const nextEnd = thumb === 'end' ? Math.max(raw, curStart) : curEnd;
            const next = thumb === 'start' ? nextStart : nextEnd;
            if (target.value !== String(next)) {
                target.value = String(next);
            }
            this.activeThumb = thumb;
            this.rangeValues = [nextStart, nextEnd];
            this.value = [nextStart, nextEnd];
            this.uaiChange.emit([nextStart, nextEnd]);
        };
        this.handlePointerDown = (thumb) => () => {
            if (!this.disabled) {
                this.activeThumb = thumb;
                this.isFocused = true;
            }
        };
        this.handleFocus = (thumb) => () => {
            this.activeThumb = thumb;
            this.isFocused = true;
        };
        this.handleBlur = () => {
            this.isFocused = false;
        };
        this.handleMouseEnter = () => {
            if (!this.disabled) {
                this.isHovered = true;
            }
        };
        this.handleMouseLeave = () => {
            this.isHovered = false;
        };
    }
    handleScaleChange() {
        this.syncSteps();
        this.syncValueFromProp();
    }
    handleValueChange() {
        this.syncValueFromProp();
    }
    componentWillLoad() {
        this.syncSteps();
        this.syncValueFromProp();
    }
    getEffectiveMin() {
        if (this.internalOptions)
            return 0;
        return typeof this.min === 'number' && !Number.isNaN(this.min) ? this.min : 0;
    }
    getEffectiveMax() {
        if (this.internalOptions)
            return Math.max(0, this.internalOptions.length - 1);
        const min = this.getEffectiveMin();
        const max = typeof this.max === 'number' && !Number.isNaN(this.max) ? this.max : 100;
        return max > min ? max : min + 100;
    }
    getEffectiveStep() {
        if (this.internalOptions)
            return 1;
        return typeof this.step === 'number' && this.step > 0 ? this.step : 1;
    }
    clamp(val) {
        const min = this.getEffectiveMin();
        const max = this.getEffectiveMax();
        if (Number.isNaN(val))
            return min;
        return Math.min(max, Math.max(min, val));
    }
    syncSteps() {
        this.internalOptions = undefined;
        if (this.dataMarkers) {
            if (typeof this.dataMarkers === 'string') {
                try {
                    const parsed = JSON.parse(this.dataMarkers);
                    if (Array.isArray(parsed)) {
                        this.internalOptions = parsed;
                        this.stepArray = parsed;
                        return;
                    }
                }
                catch (_a) {
                    this.stepArray = [];
                    return;
                }
            }
            else if (Array.isArray(this.dataMarkers)) {
                this.internalOptions = this.dataMarkers;
                this.stepArray = this.dataMarkers;
                return;
            }
        }
        const min = this.getEffectiveMin();
        const max = this.getEffectiveMax();
        const step = this.getEffectiveStep();
        const count = (max - min) / step;
        const total = Number.isInteger(count) ? count + 1 : Math.floor(count) + 1;
        const items = [];
        for (let i = 0; i < total; i++) {
            const numericVal = min + i * step;
            items.push({ value: i, name: `${numericVal}` });
        }
        this.stepArray = items;
    }
    syncValueFromProp() {
        const min = this.getEffectiveMin();
        const max = this.getEffectiveMax();
        if (this.type === 'range') {
            if (Array.isArray(this.value) && this.value.length >= 2) {
                const start = this.clamp(Number(this.value[0]));
                const end = this.clamp(Number(this.value[1]));
                this.rangeValues = start <= end ? [start, end] : [end, start];
            }
            else {
                const span = max - min;
                const start = this.clamp(min + Math.round(span * 0.2));
                const end = this.clamp(min + Math.round(span * 0.8));
                this.rangeValues = [start, end];
            }
        }
        else {
            const raw = Array.isArray(this.value) ? this.value[0] : this.value;
            const parsed = raw !== undefined && raw !== null && `${raw}`.trim() !== '' ? Number(raw) : Number.NaN;
            this.singleValue = !Number.isNaN(parsed) ? this.clamp(parsed) : min;
        }
    }
    toPercent(val) {
        const min = this.getEffectiveMin();
        const max = this.getEffectiveMax();
        if (max === min)
            return 0;
        return ((val - min) * 100) / (max - min);
    }
    getStepPercent(item, index) {
        const numericValue = this.internalOptions ? index : Number(item.name);
        return this.toPercent(numericValue);
    }
    resolveStepOption(val) {
        if (this.internalOptions) {
            return this.stepArray[val];
        }
        return this.stepArray.find((item) => Number(item.name) === val);
    }
    getTooltipLabel(val) {
        const option = this.resolveStepOption(val);
        if (option) {
            return option.tooltip !== undefined ? option.tooltip : `${option.name}`;
        }
        return `${val}`;
    }
    getHeaderDisplayValue() {
        if (this.valueText !== undefined && this.valueText !== '') {
            return this.valueText;
        }
        if (this.type === 'range') {
            return `${this.rangeValues[0]} – ${this.rangeValues[1]}`;
        }
        const option = this.resolveStepOption(this.singleValue);
        return option ? `${option.name}` : `${this.singleValue}`;
    }
    render() {
        var _a;
        const min = this.getEffectiveMin();
        const max = this.getEffectiveMax();
        const step = this.getEffectiveStep();
        const isRange = this.type === 'range';
        const isNoLinear = this.type === 'no-linear';
        const labels = (_a = SLIDER_LABELS[this.language]) !== null && _a !== void 0 ? _a : SLIDER_LABELS.pt_BR;
        const accessibleName = this.ariaLabel || this.headerLabel || labels.defaultLabel;
        const startOnTop = isRange && this.rangeValues[0] === this.rangeValues[1] && this.rangeValues[0] > min;
        const startPercent = isRange ? this.toPercent(this.rangeValues[0]) : 0;
        const endPercent = isRange ? this.toPercent(this.rangeValues[1]) : this.toPercent(this.singleValue);
        const rangeWidth = Math.max(0, endPercent - startPercent);
        const tooltipVisible = Boolean(this.showTooltip && !this.disabled && (this.isHovered || this.isFocused));
        const visibleSteps = this.stepArray.length <= 12
            ? this.stepArray
            : this.stepArray.filter((_, idx) => idx === 0 || idx === this.stepArray.length - 1);
        return (index.h(index.Host, { key: '63d75f2a17601e829699d8690ccef65ef27f78f9', "aria-disabled": this.disabled ? 'true' : null }, index.h("div", { key: '00a90dbbb81eabd1bfa812c8a623eb4f87e2a271', part: "root", class: {
                slider: true,
                'slider--disabled': Boolean(this.disabled),
                'slider--range': isRange,
                'slider--no-linear': isNoLinear,
                'slider--hovered': this.isHovered && !this.disabled,
                'slider--focused': this.isFocused && !this.disabled,
            } }, this.showHeader && (index.h("div", { key: '7bf1a30ddd2d05ccc2db5300d68f9ec13077c806', part: "header", class: "slider__header" }, index.h("span", { key: '40713c9737cce3b0307aa6b3cf9781f6fc5303d8', class: "slider__header-label" }, this.headerLabel), index.h("span", { key: 'a421c61f033efe1be6909180be31bf449d7a253e', class: "slider__header-value" }, this.getHeaderDisplayValue()))), index.h("div", { key: '151b7a5af9b42116289dbaf324bc9264548f8889', part: "control", class: "slider__control", onMouseEnter: this.handleMouseEnter, onMouseLeave: this.handleMouseLeave }, index.h("div", { key: '24d43d0a543bd0bb8ee047338555d78711f4f718', part: "track", class: "slider__track" }, !isNoLinear && (index.h("div", { key: 'abb3efc47c3f77cd9b4f2b24efede93800ba0e3d', part: "range", class: "slider__range", style: { left: `${startPercent}%`, width: `${rangeWidth}%` } }))), isRange ? ([
            index.h("div", { key: "thumb-start", part: "thumb", class: {
                    slider__thumb: true,
                    'slider__thumb--active': this.activeThumb === 'start',
                }, style: { left: `${startPercent}%` } }, tooltipVisible && this.activeThumb === 'start' && (index.h("span", { part: "tooltip", class: "slider__tooltip" }, this.getTooltipLabel(this.rangeValues[0])))),
            index.h("div", { key: "thumb-end", part: "thumb", class: {
                    slider__thumb: true,
                    'slider__thumb--active': this.activeThumb === 'end',
                }, style: { left: `${endPercent}%` } }, tooltipVisible && this.activeThumb === 'end' && (index.h("span", { part: "tooltip", class: "slider__tooltip" }, this.getTooltipLabel(this.rangeValues[1])))),
            index.h("input", { key: "input-start", type: "range", class: {
                    slider__input: true,
                    'slider__input--start': true,
                    'slider__input--top': startOnTop,
                }, name: this.name ? `${this.name}-start` : undefined, min: `${min}`, max: `${max}`, step: `${step}`, value: `${this.rangeValues[0]}`, disabled: this.disabled, "aria-label": `${accessibleName} ${labels.min}`, "aria-valuetext": this.getTooltipLabel(this.rangeValues[0]), "data-test": this.dataTest ? `${this.dataTest}-start` : undefined, onInput: this.handleRangeInput('start'), onPointerDown: this.handlePointerDown('start'), onFocus: this.handleFocus('start'), onBlur: this.handleBlur }),
            index.h("input", { key: "input-end", type: "range", class: "slider__input slider__input--end", name: this.name ? `${this.name}-end` : undefined, min: `${min}`, max: `${max}`, step: `${step}`, value: `${this.rangeValues[1]}`, disabled: this.disabled, "aria-label": `${accessibleName} ${labels.max}`, "aria-valuetext": this.getTooltipLabel(this.rangeValues[1]), "data-test": this.dataTest ? `${this.dataTest}-end` : undefined, onInput: this.handleRangeInput('end'), onPointerDown: this.handlePointerDown('end'), onFocus: this.handleFocus('end'), onBlur: this.handleBlur }),
        ]) : ([
            index.h("div", { key: "thumb-single", part: "thumb", class: "slider__thumb slider__thumb--active", style: { left: `${endPercent}%` } }, tooltipVisible && (index.h("span", { part: "tooltip", class: "slider__tooltip" }, this.getTooltipLabel(this.singleValue)))),
            index.h("input", { key: "input-single", type: "range", class: "slider__input", name: this.name, min: `${min}`, max: `${max}`, step: `${step}`, value: `${this.singleValue}`, disabled: this.disabled, "aria-label": accessibleName, "aria-valuetext": this.getTooltipLabel(this.singleValue), "data-test": this.dataTest, onInput: this.handleSingleInput, onPointerDown: this.handlePointerDown('end'), onFocus: this.handleFocus('end'), onBlur: this.handleBlur }),
        ])), this.markers && visibleSteps.length > 0 && (index.h("div", { key: '3e6d7de6c818c2555049f5b8f8df93303f873a02', part: "markers", class: "slider__markers", "aria-hidden": "true" }, visibleSteps.map((item) => {
            const stepIndex = this.stepArray.indexOf(item);
            return (index.h("span", { key: stepIndex, class: "slider__tick", style: { left: `${this.getStepPercent(item, stepIndex)}%` } }));
        }))), this.label && visibleSteps.length > 0 && (index.h("div", { key: '2bb6b803d054bb0484265067d89223833e4e78bf', part: "labels", class: "slider__labels", "aria-hidden": "true" }, visibleSteps.map((item) => {
            const stepIndex = this.stepArray.indexOf(item);
            const percent = this.getStepPercent(item, stepIndex);
            return (index.h("span", { key: stepIndex, class: {
                    'slider__step-label': true,
                    'slider__step-label--start': percent <= 0,
                    'slider__step-label--end': percent >= 100,
                }, style: { left: `${percent}%` } }, item.name));
        }))))));
    }
    static get watchers() { return {
        "dataMarkers": [{
                "handleScaleChange": 0
            }],
        "min": [{
                "handleScaleChange": 0
            }],
        "max": [{
                "handleScaleChange": 0
            }],
        "step": [{
                "handleScaleChange": 0
            }],
        "value": [{
                "handleValueChange": 0
            }],
        "type": [{
                "handleValueChange": 0
            }]
    }; }
};
UaiSlider.style = uaiSliderCss();

exports.uai_slider = UaiSlider;
