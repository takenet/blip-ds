import { Host, h } from "@stencil/core";
import { UaiFormControl } from "../../utils/uai-form-control";
const SLIDER_LABELS = {
    pt_BR: { defaultLabel: 'Slider', min: 'mínimo', max: 'máximo' },
    en_US: { defaultLabel: 'Slider', min: 'minimum', max: 'maximum' },
    es_ES: { defaultLabel: 'Control deslizante', min: 'mínimo', max: 'máximo' },
};
// Number of decimal places of a number, including exponent notation (1e-7).
const decimalsOf = (value) => {
    if (!Number.isFinite(value))
        return 0;
    const [mantissa, exponent] = String(value).toLowerCase().split('e');
    const decimals = (mantissa.split('.')[1] || '').length - Number(exponent || 0);
    return Math.min(20, Math.max(0, decimals));
};
/**
 * Horizontal slider control for selecting a single value or a numeric range.
 *
 * @part root - Outer container wrapping optional header, slider control, markers and labels.
 * @part header - Optional top row displaying headerLabel and formatted numeric value.
 * @part control - Interactive slider track and thumb region.
 * @part track - Inactive full-width rail.
 * @part range - Active fill segment along the rail.
 * @part thumb - Visual thumb indicator synchronized with the native range input.
 * @part tooltip - Floating value tooltip rendered above the active thumb when showTooltip is enabled.
 * @part markers - Optional row of discrete step tick marks.
 * @part labels - Optional row of step labels rendered below the rail.
 */
export class UaiSlider {
    constructor() {
        this.disabledByForm = false;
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
            if (this.isDisabled)
                return;
            const target = event.target;
            const next = this.clamp(Number(target.value));
            this.singleValue = next;
            this.value = next;
            this.syncFormValue();
            this.uaiChange.emit(this.toStepOption(next));
        };
        this.handleRangeInput = (thumb) => (event) => {
            if (this.isDisabled)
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
            this.syncFormValue();
            this.uaiChange.emit([nextStart, nextEnd]);
        };
        this.handlePointerDown = (thumb) => () => {
            if (!this.isDisabled) {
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
            if (!this.isDisabled) {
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
    handleNameChange() {
        this.syncFormValue();
    }
    componentWillLoad() {
        var _a;
        this.initialValue = Array.isArray(this.value) ? [this.value[0], this.value[1]] : this.value;
        if (typeof ((_a = this.internals) === null || _a === void 0 ? void 0 : _a.setFormValue) === 'function') {
            this.formControl = new UaiFormControl({
                internals: this.internals,
                defaultValue: () => null,
                onReset: () => this.restoreInitialValue(),
                onDisabledChange: (disabled) => {
                    this.disabledByForm = disabled;
                },
            });
        }
        this.syncSteps();
        this.syncValueFromProp();
    }
    formResetCallback() {
        var _a;
        (_a = this.formControl) === null || _a === void 0 ? void 0 : _a.reset();
    }
    formDisabledCallback(disabled) {
        var _a;
        (_a = this.formControl) === null || _a === void 0 ? void 0 : _a.setDisabled(disabled);
    }
    formStateRestoreCallback(state) {
        var _a;
        if (!state)
            return;
        const values = state.split(',').map(Number);
        if (values.some((value) => Number.isNaN(value)))
            return;
        this.value = this.type === 'range' ? [values[0], (_a = values[1]) !== null && _a !== void 0 ? _a : values[0]] : values[0];
    }
    get isDisabled() {
        return Boolean(this.disabled || this.disabledByForm);
    }
    restoreInitialValue() {
        const initial = this.initialValue;
        this.value = Array.isArray(initial) ? [initial[0], initial[1]] : initial;
        this.syncValueFromProp();
        this.uaiChange.emit(this.type === 'range' ? [...this.rangeValues] : this.toStepOption(this.singleValue));
    }
    formValue() {
        if (this.type !== 'range')
            return `${this.singleValue}`;
        if (!this.name)
            return null;
        const data = new FormData();
        data.append(this.name, `${this.rangeValues[0]}`);
        data.append(this.name, `${this.rangeValues[1]}`);
        return data;
    }
    syncFormValue() {
        if (!this.formControl)
            return;
        const state = this.type === 'range' ? this.rangeValues.join(',') : `${this.singleValue}`;
        this.formControl.setValue(this.formValue(), state);
    }
    /** Rounds to the precision of step (and min), so 0.1 + 0.2 reads 0.3. */
    round(val) {
        if (this.internalOptions)
            return Math.round(val);
        const precision = Math.max(decimalsOf(this.getEffectiveStep()), decimalsOf(this.getEffectiveMin()));
        return Number(val.toFixed(precision));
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
        return Math.min(max, Math.max(min, this.round(val)));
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
            const numericVal = this.round(min + i * step);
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
        this.syncFormValue();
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
    // The fill and no-linear payload: always a StepOption, also for values between the generated steps.
    toStepOption(val) {
        const option = this.resolveStepOption(val);
        if (option)
            return option;
        return { value: Math.round((val - this.getEffectiveMin()) / this.getEffectiveStep()), name: `${val}` };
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
        const tooltipVisible = Boolean(this.showTooltip && !this.isDisabled && (this.isHovered || this.isFocused));
        const visibleSteps = this.stepArray.length <= 12
            ? this.stepArray
            : this.stepArray.filter((_, idx) => idx === 0 || idx === this.stepArray.length - 1);
        return (h(Host, { key: '89b2fc2e6427212b9ba56e119149184f8e54e243', "aria-disabled": this.isDisabled ? 'true' : null }, h("div", { key: '1dface0803e9202582f57825205bde571f63df96', part: "root", class: {
                slider: true,
                'slider--disabled': Boolean(this.isDisabled),
                'slider--range': isRange,
                'slider--no-linear': isNoLinear,
                'slider--hovered': this.isHovered && !this.isDisabled,
                'slider--focused': this.isFocused && !this.isDisabled,
            } }, this.showHeader && (h("div", { key: '4bd15a9bd9e654f9b27c857fe003e10e38acfd07', part: "header", class: "slider__header" }, h("span", { key: '97adc9ab36e7717669a85011393e4db1ff82723c', class: "slider__header-label" }, this.headerLabel), h("span", { key: 'c20c41de326870a9dd547dfde1300f9f7f21f13b', class: "slider__header-value" }, this.getHeaderDisplayValue()))), h("div", { key: '9981f0fdcc54a9ce160560315d64c03a6d76301f', part: "control", class: "slider__control", onMouseEnter: this.handleMouseEnter, onMouseLeave: this.handleMouseLeave }, h("div", { key: '9e73b0d76a0973bd5666fa913b87a74e94562318', part: "track", class: "slider__track" }, !isNoLinear && (h("div", { key: '3c4d9dd2fc1fe2182ae5f4a27d279d51d0e601d9', part: "range", class: "slider__range", style: { left: `${startPercent}%`, width: `${rangeWidth}%` } }))), isRange ? ([
            h("div", { key: "thumb-start", part: "thumb", class: {
                    slider__thumb: true,
                    'slider__thumb--active': this.activeThumb === 'start',
                }, style: { left: `${startPercent}%` } }, tooltipVisible && this.activeThumb === 'start' && (h("span", { part: "tooltip", class: "slider__tooltip" }, this.getTooltipLabel(this.rangeValues[0])))),
            h("div", { key: "thumb-end", part: "thumb", class: {
                    slider__thumb: true,
                    'slider__thumb--active': this.activeThumb === 'end',
                }, style: { left: `${endPercent}%` } }, tooltipVisible && this.activeThumb === 'end' && (h("span", { part: "tooltip", class: "slider__tooltip" }, this.getTooltipLabel(this.rangeValues[1])))),
            h("input", { key: "input-start", type: "range", class: {
                    slider__input: true,
                    'slider__input--start': true,
                    'slider__input--top': startOnTop,
                }, min: `${min}`, max: `${max}`, step: `${step}`, value: `${this.rangeValues[0]}`, disabled: this.isDisabled, "aria-label": `${accessibleName} ${labels.min}`, "aria-valuetext": this.getTooltipLabel(this.rangeValues[0]), "data-test": this.dataTest ? `${this.dataTest}-start` : undefined, onInput: this.handleRangeInput('start'), onPointerDown: this.handlePointerDown('start'), onFocus: this.handleFocus('start'), onBlur: this.handleBlur }),
            h("input", { key: "input-end", type: "range", class: "slider__input slider__input--end", min: `${min}`, max: `${max}`, step: `${step}`, value: `${this.rangeValues[1]}`, disabled: this.isDisabled, "aria-label": `${accessibleName} ${labels.max}`, "aria-valuetext": this.getTooltipLabel(this.rangeValues[1]), "data-test": this.dataTest ? `${this.dataTest}-end` : undefined, onInput: this.handleRangeInput('end'), onPointerDown: this.handlePointerDown('end'), onFocus: this.handleFocus('end'), onBlur: this.handleBlur }),
        ]) : ([
            h("div", { key: "thumb-single", part: "thumb", class: "slider__thumb slider__thumb--active", style: { left: `${endPercent}%` } }, tooltipVisible && (h("span", { part: "tooltip", class: "slider__tooltip" }, this.getTooltipLabel(this.singleValue)))),
            h("input", { key: "input-single", type: "range", class: "slider__input", min: `${min}`, max: `${max}`, step: `${step}`, value: `${this.singleValue}`, disabled: this.isDisabled, "aria-label": accessibleName, "aria-valuetext": this.getTooltipLabel(this.singleValue), "data-test": this.dataTest, onInput: this.handleSingleInput, onPointerDown: this.handlePointerDown('end'), onFocus: this.handleFocus('end'), onBlur: this.handleBlur }),
        ])), this.markers && visibleSteps.length > 0 && (h("div", { key: '1192ec2cc475d7ebaddacc3936416cb19d938c73', part: "markers", class: "slider__markers", "aria-hidden": "true" }, visibleSteps.map((item) => {
            const stepIndex = this.stepArray.indexOf(item);
            return (h("span", { key: stepIndex, class: "slider__tick", style: { left: `${this.getStepPercent(item, stepIndex)}%` } }));
        }))), this.label && visibleSteps.length > 0 && (h("div", { key: '8eca7d2c7109ec32c8e8c63f8470289f065c5632', part: "labels", class: "slider__labels", "aria-hidden": "true" }, visibleSteps.map((item) => {
            const stepIndex = this.stepArray.indexOf(item);
            const percent = this.getStepPercent(item, stepIndex);
            return (h("span", { key: stepIndex, class: {
                    'slider__step-label': true,
                    'slider__step-label--start': percent <= 0,
                    'slider__step-label--end': percent >= 100,
                }, style: { left: `${percent}%` } }, item.name));
        }))))));
    }
    static get is() { return "uai-slider"; }
    static get encapsulation() { return "shadow"; }
    static get formAssociated() { return true; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-slider.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-slider.css"]
        };
    }
    static get properties() {
        return {
            "step": {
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
                    "text": "Step increment between selectable values.\nUse a positive number for discrete intervals; defaults to 1.\nPair with min, max and markers when displaying discrete ticks.\nAvoid zero or negative values."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "step",
                "defaultValue": "1"
            },
            "min": {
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
                    "text": "Minimum selectable value of the slider.\nUse together with max to establish the numeric scale.\nPair with step to control precision.\nAvoid setting min greater than or equal to max."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "min",
                "defaultValue": "0"
            },
            "max": {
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
                    "text": "Maximum selectable value of the slider.\nUse together with min to establish the numeric scale.\nPair with step to control precision.\nAvoid setting max less than or equal to min."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "max",
                "defaultValue": "100"
            },
            "value": {
                "type": "number",
                "mutable": true,
                "complexType": {
                    "original": "UaiSliderValue",
                    "resolved": "[number, number] | number",
                    "references": {
                        "UaiSliderValue": {
                            "location": "import",
                            "path": "./uai-slider-interface",
                            "id": "src/components/uai-slider/uai-slider-interface.ts::UaiSliderValue",
                            "referenceLocation": "UaiSliderValue"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Current value of the slider: a single number for fill/no-linear modes, or a [start, end] tuple for range mode.\nUse controlled state with uaiChange to synchronize external UI.\nPair with type=\"range\" when passing a two-element numeric tuple.\nAvoid passing values outside [min, max]."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "value"
            },
            "markers": {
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
                    "text": "Displays discrete step tick marks below the rail.\nUse when users benefit from visual anchors along the scale.\nPair with step or dataMarkers so tick count stays legible.\nAvoid enabling on dense scales with dozens of steps."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "markers",
                "defaultValue": "false"
            },
            "label": {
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
                    "text": "Displays step labels below the rail.\nUse with markers or dataMarkers to expose scale endpoints and steps.\nPair with concise text or numeric values to prevent wrapping.\nAvoid long sentences inside step labels."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "label",
                "defaultValue": "false"
            },
            "type": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiSliderType",
                    "resolved": "\"fill\" | \"no-linear\" | \"range\"",
                    "references": {
                        "UaiSliderType": {
                            "location": "import",
                            "path": "./uai-slider-interface",
                            "id": "src/components/uai-slider/uai-slider-interface.ts::UaiSliderType",
                            "referenceLocation": "UaiSliderType"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Visual and interaction mode of the slider: \"fill\" (single thumb with active fill), \"range\" (two thumbs), or \"no-linear\" (single thumb without active fill).\nUse \"fill\" for progressive quantities, \"range\" for min/max bounds, and \"no-linear\" for relative positions.\nPair \"range\" with a [start, end] tuple in value.\nAvoid using \"no-linear\" when accumulated progress matters."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "type",
                "defaultValue": "'fill'"
            },
            "dataMarkers": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string | UaiSliderStepOption[]",
                    "resolved": "UaiSliderStepOption[] | string",
                    "references": {
                        "UaiSliderStepOption": {
                            "location": "import",
                            "path": "./uai-slider-interface",
                            "id": "src/components/uai-slider/uai-slider-interface.ts::UaiSliderStepOption",
                            "referenceLocation": "UaiSliderStepOption"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Custom discrete step definitions as an array or JSON string of StepOption items.\nUse when steps map to named tiers (such as plans or qualitative levels).\nPair with markers and label to show each tier name and optional tooltip.\nAvoid malformed JSON strings."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "data-markers"
            },
            "disabled": {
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
                    "text": "Disables pointer and keyboard interaction and applies disabled styling.\nUse when the setting cannot be adjusted in the current context.\nPair with contextual helper copy explaining why the control is unavailable.\nAvoid hiding critical current values when disabled."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "disabled",
                "defaultValue": "false"
            },
            "showHeader": {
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
                    "text": "Displays a header row with headerLabel and the current formatted value above the rail.\nUse to keep the setting name and live readout permanently visible.\nPair with headerLabel and optional valueText.\nAvoid duplicating the same label externally when showHeader is active."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "show-header",
                "defaultValue": "false"
            },
            "headerLabel": {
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
                    "text": "Visible title shown on the left side of the optional header row.\nUse a short noun phrase naming the controlled parameter.\nPair with showHeader={true}.\nAvoid omitting an accessible label when showHeader is false."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "header-label",
                "defaultValue": "''"
            },
            "valueText": {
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
                    "text": "Custom formatted readout shown on the right side of the optional header row.\nUse when units or formatting (such as currency or percentage) are needed.\nPair with showHeader={true}; defaults to the current numeric or option value.\nAvoid contradicting the actual slider value."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "value-text"
            },
            "showTooltip": {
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
                    "text": "Displays a floating value tooltip above the active thumb on hover or focus.\nUse when users need precise feedback while dragging without a persistent header.\nPair with dataMarkers tooltips for qualitative scales.\nAvoid enabling simultaneously with dense overlays above the rail."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "show-tooltip",
                "defaultValue": "false"
            },
            "name": {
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
                    "text": "Name of the value in the submitted form data: the slider joins the parent form (form-associated).\nUse when submitting the slider inside an HTML form; fill and no-linear submit the current value as one entry\n(the step index with dataMarkers), range submits two entries under the same name, start then end\n(read them with formData.getAll(name)). A form reset restores the initial value and a disabled fieldset disables it.\nPair with standard form controls.\nAvoid duplicating names across unrelated sliders in the same form."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "name"
            },
            "ariaLabel": {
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
                    "text": "Accessible name for the slider when no visible headerLabel is provided.\nUse a descriptive label identifying the controlled value for screen readers.\nPair with native form semantics when showHeader is false.\nAvoid leaving the slider without either headerLabel or ariaLabel."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "aria-label",
                "defaultValue": "null"
            },
            "language": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiSliderLanguage",
                    "resolved": "\"en_US\" | \"es_ES\" | \"pt_BR\"",
                    "references": {
                        "UaiSliderLanguage": {
                            "location": "import",
                            "path": "./uai-slider-interface",
                            "id": "src/components/uai-slider/uai-slider-interface.ts::UaiSliderLanguage",
                            "referenceLocation": "UaiSliderLanguage"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Language used for built-in accessible labels such as range minimum and maximum suffixes.\nUse \"pt_BR\", \"en_US\", or \"es_ES\" to match the surrounding application locale.\nPair with type=\"range\" or default fallback accessible names.\nAvoid unsupported locale codes."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "language",
                "defaultValue": "'pt_BR'"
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
                    "text": "Test selector forwarded as data-test on the primary range input.\nUse in automated tests to locate the control reliably.\nPair with semantic queries whenever possible.\nAvoid using dataTest for styling hooks."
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
            "disabledByForm": {},
            "stepArray": {},
            "internalOptions": {},
            "singleValue": {},
            "rangeValues": {},
            "activeThumb": {},
            "isHovered": {},
            "isFocused": {}
        };
    }
    static get events() {
        return [{
                "method": "uaiChange",
                "name": "uaiChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted whenever the slider value changes via pointer, keyboard or form reset.\nUse to update controlled state. The detail keeps one shape per type: fill and no-linear always emit a StepOption\n({ value: step index, name: value as text, tooltip? }, the dataMarkers item when dataMarkers is set), like bds-slider;\nrange always emits a [start, end] tuple of numbers. Numbers are rounded to the precision of step.\nPair with value for controlled usage.\nAvoid mutating the emitted detail object in place."
                },
                "complexType": {
                    "original": "UaiSliderChangeDetail",
                    "resolved": "UaiSliderStepOption | [number, number] | number",
                    "references": {
                        "UaiSliderChangeDetail": {
                            "location": "import",
                            "path": "./uai-slider-interface",
                            "id": "src/components/uai-slider/uai-slider-interface.ts::UaiSliderChangeDetail",
                            "referenceLocation": "UaiSliderChangeDetail"
                        }
                    }
                }
            }];
    }
    static get watchers() {
        return [{
                "propName": "dataMarkers",
                "methodName": "handleScaleChange"
            }, {
                "propName": "min",
                "methodName": "handleScaleChange"
            }, {
                "propName": "max",
                "methodName": "handleScaleChange"
            }, {
                "propName": "step",
                "methodName": "handleScaleChange"
            }, {
                "propName": "value",
                "methodName": "handleValueChange"
            }, {
                "propName": "type",
                "methodName": "handleValueChange"
            }, {
                "propName": "name",
                "methodName": "handleNameChange"
            }];
    }
    static get attachInternalsMemberName() { return "internals"; }
}
