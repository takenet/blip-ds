import { Host, h } from '@stencil/core';
const MAX_MARKERS = 100;
export class Slider {
  constructor() {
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
    return (h(Host, null, h("input", { ref: this.refInputSlide, type: "range", class: {
        input_slide: true,
      }, value: this.value, onInput: this.onInputSlide, onMouseEnter: this.onInputMouseEnter, onMouseLeave: this.onInputMouseLeave, "data-test": this.dataTest }), h("div", { class: "track-bg" }, this.markers &&
      this.stepArray.map((item, index) => (h("div", { key: index, class: {
          step: true,
          'step--first': index === 0,
          'step--last': index === this.stepArray.length - 1,
          'step--positioned': this.areNumericMarkers,
          'step--range-min': this.areNumericMarkers &&
            (this.max ?? 100) !== (this.min ?? 0) &&
            Number(item.name) === (this.min ?? 0),
          'step--range-max': this.areNumericMarkers &&
            (this.max ?? 100) !== (this.min ?? 0) &&
            Number(item.name) === (this.max ?? 100),
        }, style: this.areNumericMarkers ? { left: `${this.markerPosition(item)}%` } : undefined }, this.label && h("bds-typo", { class: "label-step", variant: "fs-10" }, `${item.name}`)))), h("div", { class: { [`progress-bar`]: true, [`progress-bar-liner`]: this.type !== 'no-linear' }, ref: this.refProgressBar }, h("bds-tooltip", { ref: this.refBdsTooltip, class: { [`progress-bar-tooltip`]: true }, position: this.tooltipPosition, "tooltip-text": this.inputValue }, h("div", { class: { [`progress-bar-thumb`]: true } }))))));
  }
  static get is() { return "bds-slider"; }
  static get encapsulation() { return "shadow"; }
  static get originalStyleUrls() {
    return {
      "$": ["slider.scss"]
    };
  }
  static get styleUrls() {
    return {
      "$": ["slider.css"]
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
          "text": "Step, property to insert steps into the input range."
        },
        "attribute": "step",
        "reflect": false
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
          "text": "Min, property to set the minimum value of the range."
        },
        "attribute": "min",
        "reflect": false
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
          "text": "Max, property to set the maximum value of the range."
        },
        "attribute": "max",
        "reflect": false
      },
      "value": {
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
          "text": "Value, prop to define value of input."
        },
        "attribute": "value",
        "reflect": false,
        "defaultValue": "this.min ? this.min : 0"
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
          "text": "Markers, Prop to enable markers."
        },
        "attribute": "markers",
        "reflect": false,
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
          "text": "Label, Prop to enable Label."
        },
        "attribute": "label",
        "reflect": false,
        "defaultValue": "false"
      },
      "type": {
        "type": "string",
        "mutable": false,
        "complexType": {
          "original": "typeRange",
          "resolved": "\"fill\" | \"no-linear\"",
          "references": {
            "typeRange": {
              "location": "import",
              "path": "./slider-interface"
            }
          }
        },
        "required": false,
        "optional": true,
        "docs": {
          "tags": [],
          "text": "Type, prop to select type of slider."
        },
        "attribute": "type",
        "reflect": false,
        "defaultValue": "'fill'"
      },
      "dataMarkers": {
        "type": "string",
        "mutable": false,
        "complexType": {
          "original": "string | StepOption[]",
          "resolved": "StepOption[] | string",
          "references": {
            "StepOption": {
              "location": "import",
              "path": "./slider-interface"
            }
          }
        },
        "required": false,
        "optional": true,
        "docs": {
          "tags": [],
          "text": "Data Markers, prop to select ype of markers."
        },
        "attribute": "data-markers",
        "reflect": false
      },
      "markerValues": {
        "type": "string",
        "mutable": false,
        "complexType": {
          "original": "string | number[]",
          "resolved": "number[] | string",
          "references": {}
        },
        "required": false,
        "optional": true,
        "docs": {
          "tags": [],
          "text": "Marker values to render for numeric ranges."
        },
        "attribute": "marker-values",
        "reflect": false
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
        "attribute": "data-test",
        "reflect": false,
        "defaultValue": "null"
      }
    };
  }
  static get states() {
    return {
      "stepArray": {},
      "internalOptions": {},
      "inputValue": {},
      "tooltipPosition": {}
    };
  }
  static get events() {
    return [{
        "method": "bdsChange",
        "name": "bdsChange",
        "bubbles": true,
        "cancelable": true,
        "composed": true,
        "docs": {
          "tags": [],
          "text": "bdsChange. Event to return selected date value."
        },
        "complexType": {
          "original": "any",
          "resolved": "any",
          "references": {}
        }
      }];
  }
  static get watchers() {
    return [{
        "propName": "markerValues",
        "methodName": "onNumericMarkerOptionsChange"
      }, {
        "propName": "min",
        "methodName": "onNumericMarkerOptionsChange"
      }, {
        "propName": "max",
        "methodName": "onNumericMarkerOptionsChange"
      }, {
        "propName": "step",
        "methodName": "onNumericMarkerOptionsChange"
      }];
  }
}
