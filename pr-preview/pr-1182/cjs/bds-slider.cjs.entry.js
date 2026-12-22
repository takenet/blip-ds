'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

const index = require('./index-6a53aecf.js');

const sliderCss = ":host{position:relative;display:-ms-flexbox;display:flex;width:100%;height:32px}.track-bg{position:absolute;display:-ms-flexbox;display:flex;-ms-flex-pack:justify;justify-content:space-between;inset:0 8px;pointer-events:none}.track-bg .progress-bar{position:absolute;height:4px;border-radius:1rem}.track-bg .progress-bar-liner{background-color:var(--color-primary, #1e6bf1)}.track-bg .progress-bar-tooltip{position:absolute;top:-6px;right:-0.5rem}.track-bg .progress-bar-thumb{position:relative;width:1rem;height:1rem;border-radius:1rem;background-color:var(--color-primary, #1e6bf1)}.track-bg .progress-bar-thumb::before{content:\"\";position:absolute;inset:0;background-color:var(--color-hover, rgba(0, 0, 0, 0.08));border-radius:1rem;-webkit-transition:all 0.3s ease-in-out;transition:all 0.3s ease-in-out}.track-bg .progress-bar-hover .progress-bar-thumb::before{-webkit-transform:scale(2);transform:scale(2)}.track-bg::before{content:\"\";position:absolute;inset:0;height:4px;background-color:var(--color-content-default, #282828);opacity:0.16;border-radius:1rem}.track-bg .step{position:relative;width:2px;height:8px;display:-ms-flexbox;display:flex;-ms-flex-pack:center;justify-content:center;background-color:var(--color-content-disable, #595959);border-bottom-left-radius:1rem;border-bottom-right-radius:1rem}.track-bg .step .label-step{margin-top:1rem;white-space:nowrap}.track-bg .step.step--first:not(.step--positioned),.track-bg .step.step--range-min{-ms-flex-pack:start;justify-content:flex-start}.track-bg .step.step--positioned{position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%)}.track-bg .step.step--positioned.step--range-min{-webkit-transform:none;transform:none}.track-bg .step.step--positioned.step--range-max{-webkit-transform:translateX(-100%);transform:translateX(-100%)}.track-bg .step.step--last:not(.step--positioned) .label-step,.track-bg .step.step--range-max .label-step{position:absolute;right:0;top:0}.element-min{position:relative;height:4px;background-color:var(--color-primary, #1e6bf1);border-top-left-radius:1rem;border-bottom-left-radius:1rem}.element-max{position:relative;height:4px;border-top-right-radius:1rem;border-bottom-right-radius:1rem}.input_slide{-webkit-appearance:none;-moz-appearance:none;appearance:none;margin:0;background:transparent;cursor:pointer;width:100%;height:4px;position:relative;border-radius:1rem;background:transparent;color:-internal-light-dark(transparent, transparent)}.input_slide.has_min{border-top-left-radius:0;border-bottom-left-radius:0;margin-left:0}.input_slide.has_max{border-top-right-radius:0;border-bottom-right-radius:0}.input_slide:hover .input_slide::-webkit-slider-thumb,.input_slide:hover .input_slide::-moz-range-thumb{-webkit-appearance:none}.input_slide::-webkit-slider-thumb,.input_slide::-moz-range-thumb{-webkit-appearance:none;position:relative;height:16px;width:16px;border-radius:50%;border:none}.group_slide{position:relative;width:100%}.group_slide .input_slide{width:inherit;position:absolute}.group_slide .input_slide_start{left:0}.group_slide .input_slide_end{right:0}.group_slide .input_slide::-webkit-slider-thumb,.group_slide .input_slide::-moz-range-thumb{-webkit-appearance:none}";

const MAX_MARKERS = 100;
const Slider = class {
  constructor(hostRef) {
    index.registerInstance(this, hostRef);
    this.bdsChange = index.createEvent(this, "bdsChange", 7);
    this.areNumericMarkers = false;
    this.toStrictNumbers = (values) => {
      const numbers = values.map((value) => {
        if (typeof value === 'number')
          return value;
        if (typeof value !== 'string' || value.trim() === '')
          return NaN;
        return Number(value);
      });
      return numbers.every(Number.isFinite) ? numbers : null;
    };
    this.warnInvalidMarkerValues = () => {
      // eslint-disable-next-line no-console
      console.warn('[bds-slider] Invalid marker-values; expected a JSON array of finite numbers.');
    };
    this.parseMarkerValues = () => {
      if (Array.isArray(this.markerValues)) {
        const markerValues = this.toStrictNumbers(this.markerValues);
        if (markerValues === null)
          this.warnInvalidMarkerValues();
        return markerValues;
      }
      if (typeof this.markerValues !== 'string' || this.markerValues.trim() === '') {
        return null;
      }
      let parsed;
      try {
        parsed = JSON.parse(this.markerValues);
      }
      catch {
        this.warnInvalidMarkerValues();
        return null;
      }
      if (!Array.isArray(parsed)) {
        this.warnInvalidMarkerValues();
        return null;
      }
      const markerValues = this.toStrictNumbers(parsed);
      if (markerValues === null)
        this.warnInvalidMarkerValues();
      return markerValues;
    };
    this.updateNumericMarkers = () => {
      const markerValues = this.parseMarkerValues();
      this.areNumericMarkers = true;
      if (markerValues !== null) {
        const min = this.min ?? 0;
        const max = this.max ?? 100;
        this.stepArray = Array.from(new Set(markerValues.filter((value) => value >= min && value <= max)))
          .sort((first, second) => first - second)
          .map((value) => ({ value: (value - min) / (this.step ?? 1), name: String(value) }));
        return;
      }
      const min = this.min ?? 0;
      const max = this.max ?? 100;
      const step = this.step ?? 1;
      const numberOfSteps = (max - min) / step;
      this.stepArray = this.arrayToSteps(numberOfSteps, Number.isInteger(numberOfSteps));
    };
    this.refInputSlide = (el) => {
      this.inputSlide = el;
    };
    this.refBdsTooltip = (el) => {
      this.bdsTooltip = el;
    };
    this.refProgressBar = (el) => {
      this.progressBar = el;
    };
    this.valuePercent = (element) => {
      const input = element;
      const min = input.min ? parseInt(input.min) : 0;
      const max = parseInt(input.max);
      const val = parseInt(input.value);
      const percentage = ((val - min) * 100) / (max - min);
      return percentage;
    };
    this.computeTooltipPosition = (percent) => {
      if (percent <= 0)
        return 'top-left';
      if (percent >= 100)
        return 'top-right';
      return 'top-center';
    };
    this.getTooltipText = (item) => {
      return item.tooltip !== undefined ? item.tooltip : item.name.toString();
    };
    this.onInputSlide = (ev) => {
      const input = ev.target;
      this.progressBar.style.width = `${this.valuePercent(input)}%`;
      const valueName = this.emiterChange(parseInt(input.value));
      this.inputValue = this.stepArray.length > 0 ? this.getTooltipText(valueName) : input.value;
      this.tooltipPosition = this.computeTooltipPosition(this.valuePercent(input));
      this.bdsChange.emit(valueName);
    };
    this.onInputMouseEnter = () => {
      this.bdsTooltip.visible();
      this.progressBar.classList.add(`progress-bar-hover`);
    };
    this.onInputMouseLeave = () => {
      this.bdsTooltip.invisible();
      this.progressBar.classList.remove(`progress-bar-hover`);
    };
    this.emiterChange = (value) => {
      if (this.internalOptions) {
        return this.stepArray[value];
      }
      else {
        const min = this.min ?? 0;
        const step = this.step ?? 1;
        return { value: (value - min) / step, name: String(value) };
      }
    };
    this.markerPosition = (item) => {
      const min = this.min ?? 0;
      const max = this.max ?? 100;
      return max !== min ? ((Number(item.name) - min) * 100) / (max - min) : 50;
    };
    this.stepArray = undefined;
    this.internalOptions = undefined;
    this.inputValue = this.value?.toString() ?? (this.min ? this.min.toString() : '0');
    this.tooltipPosition = 'top-center';
    this.step = undefined;
    this.min = undefined;
    this.max = undefined;
    this.value = this.min ? this.min : 0;
    this.markers = false;
    this.label = false;
    this.type = 'fill';
    this.dataMarkers = undefined;
    this.markerValues = undefined;
    this.dataTest = null;
  }
  componentWillLoad() {
    if (this.dataMarkers) {
      this.areNumericMarkers = false;
      if (typeof this.dataMarkers === 'string') {
        this.internalOptions = JSON.parse(this.dataMarkers);
        this.stepArray = this.internalOptions;
      }
      else {
        this.internalOptions = this.dataMarkers;
        this.stepArray = this.internalOptions;
      }
      const initialIndex = this.value ?? 0;
      const initialItem = this.stepArray[initialIndex];
      if (initialItem) {
        this.inputValue = this.getTooltipText(initialItem);
      }
      const percent = this.stepArray.length > 1 ? (initialIndex / (this.stepArray.length - 1)) * 100 : 50;
      this.tooltipPosition = this.computeTooltipPosition(percent);
    }
    else {
      this.updateNumericMarkers();
      const min = this.min ?? 0;
      const max = this.max ?? 100;
      const value = this.value ?? min;
      const percent = max !== min ? ((value - min) * 100) / (max - min) : 50;
      this.tooltipPosition = this.computeTooltipPosition(percent);
    }
  }
  onNumericMarkerOptionsChange() {
    if (this.dataMarkers)
      return;
    this.updateNumericMarkers();
  }
  componentDidLoad() {
    this.progressBar.style.width = `${this.valuePercent(this.inputSlide)}%`;
  }
  componentDidRender() {
    if (this.internalOptions) {
      this.inputSlide.min = '0';
      this.inputSlide.max = `${this.internalOptions.length - 1}`;
      this.inputSlide.step = '1';
    }
    else {
      this.inputSlide.min = this.min ? `${this.min}` : '';
      this.inputSlide.max = this.max ? `${this.max}` : '';
      this.inputSlide.step = this.step ? `${this.step}` : '';
    }
  }
  componentDidUpdate() {
    this.progressBar.style.width = `${this.valuePercent(this.inputSlide)}%`;
    const valueName = this.emiterChange(parseInt(this.inputSlide.value));
    this.inputValue = this.stepArray.length > 0 ? this.getTooltipText(valueName) : this.inputSlide.value;
    this.tooltipPosition = this.computeTooltipPosition(this.valuePercent(this.inputSlide));
  }
  arrayToSteps(value, int) {
    const numberToCalc = int ? value + 1 : value;
    const stepCount = Math.ceil(numberToCalc);
    const markerInterval = Math.max(1, Math.ceil((stepCount - 1) / (MAX_MARKERS - 1)));
    const valueSteps = [];
    for (let i = 0; i < stepCount; i += markerInterval) {
      valueSteps.push(i);
    }
    if (stepCount > 0 && valueSteps[valueSteps.length - 1] !== stepCount - 1) {
      valueSteps.push(stepCount - 1);
    }
    return valueSteps.map((term) => ({ value: term, name: String(term * (this.step ?? 1) + (this.min ?? 0)) }));
  }
  render() {
    return (index.h(index.Host, null, index.h("input", { ref: this.refInputSlide, type: "range", class: {
        input_slide: true,
      }, value: this.value, onInput: this.onInputSlide, onMouseEnter: this.onInputMouseEnter, onMouseLeave: this.onInputMouseLeave, "data-test": this.dataTest }), index.h("div", { class: "track-bg" }, this.markers &&
      this.stepArray.map((item, index$1) => (index.h("div", { key: index$1, class: {
          step: true,
          'step--first': index$1 === 0,
          'step--last': index$1 === this.stepArray.length - 1,
          'step--positioned': this.areNumericMarkers,
          'step--range-min': this.areNumericMarkers &&
            (this.max ?? 100) !== (this.min ?? 0) &&
            Number(item.name) === (this.min ?? 0),
          'step--range-max': this.areNumericMarkers &&
            (this.max ?? 100) !== (this.min ?? 0) &&
            Number(item.name) === (this.max ?? 100),
        }, style: this.areNumericMarkers ? { left: `${this.markerPosition(item)}%` } : undefined }, this.label && index.h("bds-typo", { class: "label-step", variant: "fs-10" }, `${item.name}`)))), index.h("div", { class: { [`progress-bar`]: true, [`progress-bar-liner`]: this.type !== 'no-linear' }, ref: this.refProgressBar }, index.h("bds-tooltip", { ref: this.refBdsTooltip, class: { [`progress-bar-tooltip`]: true }, position: this.tooltipPosition, "tooltip-text": this.inputValue }, index.h("div", { class: { [`progress-bar-thumb`]: true } }))))));
  }
  static get watchers() { return {
    "markerValues": ["onNumericMarkerOptionsChange"],
    "min": ["onNumericMarkerOptionsChange"],
    "max": ["onNumericMarkerOptionsChange"],
    "step": ["onNumericMarkerOptionsChange"]
  }; }
};
Slider.style = sliderCss;

exports.bds_slider = Slider;
