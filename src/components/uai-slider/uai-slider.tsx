import { AttachInternals, Component, Event, EventEmitter, Host, Prop, State, Watch, h } from '@stencil/core';
import { UaiFormControl, UaiFormValue } from '../../utils/uai-form-control';
import {
  UaiSliderChangeDetail,
  UaiSliderLanguage,
  UaiSliderStepOption,
  UaiSliderType,
  UaiSliderValue,
} from './uai-slider-interface';

const SLIDER_LABELS: Record<UaiSliderLanguage, { defaultLabel: string; min: string; max: string }> = {
  pt_BR: { defaultLabel: 'Slider', min: 'mínimo', max: 'máximo' },
  en_US: { defaultLabel: 'Slider', min: 'minimum', max: 'maximum' },
  es_ES: { defaultLabel: 'Control deslizante', min: 'mínimo', max: 'máximo' },
};

// Number of decimal places of a number, including exponent notation (1e-7).
const decimalsOf = (value: number): number => {
  if (!Number.isFinite(value)) return 0;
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
@Component({
  tag: 'uai-slider',
  styleUrl: 'uai-slider.scss',
  shadow: true,
  formAssociated: true,
})
export class UaiSlider {
  @AttachInternals() internals: ElementInternals;
  @State() private disabledByForm = false;
  private formControl?: UaiFormControl;
  private initialValue?: UaiSliderValue;
  @State() private stepArray: UaiSliderStepOption[] = [];
  @State() private internalOptions?: UaiSliderStepOption[];
  @State() private singleValue = 0;
  @State() private rangeValues: [number, number] = [20, 80];
  @State() private activeThumb: 'start' | 'end' = 'end';
  @State() private isHovered = false;
  @State() private isFocused = false;

  /**
   * Step increment between selectable values.
   * Use a positive number for discrete intervals; defaults to 1.
   * Pair with min, max and markers when displaying discrete ticks.
   * Avoid zero or negative values.
   */
  @Prop() step?: number = 1;

  /**
   * Minimum selectable value of the slider.
   * Use together with max to establish the numeric scale.
   * Pair with step to control precision.
   * Avoid setting min greater than or equal to max.
   */
  @Prop() min?: number = 0;

  /**
   * Maximum selectable value of the slider.
   * Use together with min to establish the numeric scale.
   * Pair with step to control precision.
   * Avoid setting max less than or equal to min.
   */
  @Prop() max?: number = 100;

  /**
   * Current value of the slider: a single number for fill/no-linear modes, or a [start, end] tuple for range mode.
   * Use controlled state with uaiChange to synchronize external UI.
   * Pair with type="range" when passing a two-element numeric tuple.
   * Avoid passing values outside [min, max].
   */
  @Prop({ mutable: true }) value?: UaiSliderValue;

  /**
   * Displays discrete step tick marks below the rail.
   * Use when users benefit from visual anchors along the scale.
   * Pair with step or dataMarkers so tick count stays legible.
   * Avoid enabling on dense scales with dozens of steps.
   */
  @Prop() markers?: boolean = false;

  /**
   * Displays step labels below the rail.
   * Use with markers or dataMarkers to expose scale endpoints and steps.
   * Pair with concise text or numeric values to prevent wrapping.
   * Avoid long sentences inside step labels.
   */
  @Prop() label?: boolean = false;

  /**
   * Visual and interaction mode of the slider: "fill" (single thumb with active fill), "range" (two thumbs), or "no-linear" (single thumb without active fill).
   * Use "fill" for progressive quantities, "range" for min/max bounds, and "no-linear" for relative positions.
   * Pair "range" with a [start, end] tuple in value.
   * Avoid using "no-linear" when accumulated progress matters.
   */
  @Prop() type?: UaiSliderType = 'fill';

  /**
   * Custom discrete step definitions as an array or JSON string of StepOption items.
   * Use when steps map to named tiers (such as plans or qualitative levels).
   * Pair with markers and label to show each tier name and optional tooltip.
   * Avoid malformed JSON strings.
   */
  @Prop() dataMarkers?: string | UaiSliderStepOption[];

  /**
   * Disables pointer and keyboard interaction and applies disabled styling.
   * Use when the setting cannot be adjusted in the current context.
   * Pair with contextual helper copy explaining why the control is unavailable.
   * Avoid hiding critical current values when disabled.
   */
  @Prop({ reflect: true }) disabled?: boolean = false;

  /**
   * Displays a header row with headerLabel and the current formatted value above the rail.
   * Use to keep the setting name and live readout permanently visible.
   * Pair with headerLabel and optional valueText.
   * Avoid duplicating the same label externally when showHeader is active.
   */
  @Prop() showHeader?: boolean = false;

  /**
   * Visible title shown on the left side of the optional header row.
   * Use a short noun phrase naming the controlled parameter.
   * Pair with showHeader={true}.
   * Avoid omitting an accessible label when showHeader is false.
   */
  @Prop() headerLabel?: string = '';

  /**
   * Custom formatted readout shown on the right side of the optional header row.
   * Use when units or formatting (such as currency or percentage) are needed.
   * Pair with showHeader={true}; defaults to the current numeric or option value.
   * Avoid contradicting the actual slider value.
   */
  @Prop() valueText?: string;

  /**
   * Displays a floating value tooltip above the active thumb on hover or focus.
   * Use when users need precise feedback while dragging without a persistent header.
   * Pair with dataMarkers tooltips for qualitative scales.
   * Avoid enabling simultaneously with dense overlays above the rail.
   */
  @Prop() showTooltip?: boolean = false;

  /**
   * Name of the value in the submitted form data: the slider joins the parent form (form-associated).
   * Use when submitting the slider inside an HTML form; fill and no-linear submit the current value as one entry
   * (the step index with dataMarkers), range submits two entries under the same name, start then end
   * (read them with formData.getAll(name)). A form reset restores the initial value and a disabled fieldset disables it.
   * Pair with standard form controls.
   * Avoid duplicating names across unrelated sliders in the same form.
   */
  @Prop({ reflect: true }) name?: string;

  /**
   * Accessible name for the slider when no visible headerLabel is provided.
   * Use a descriptive label identifying the controlled value for screen readers.
   * Pair with native form semantics when showHeader is false.
   * Avoid leaving the slider without either headerLabel or ariaLabel.
   */
  @Prop({ attribute: 'aria-label' }) ariaLabel: string = null;

  /**
   * Language used for built-in accessible labels such as range minimum and maximum suffixes.
   * Use "pt_BR", "en_US", or "es_ES" to match the surrounding application locale.
   * Pair with type="range" or default fallback accessible names.
   * Avoid unsupported locale codes.
   */
  @Prop() language?: UaiSliderLanguage = 'pt_BR';

  /**
   * Test selector forwarded as data-test on the primary range input.
   * Use in automated tests to locate the control reliably.
   * Pair with semantic queries whenever possible.
   * Avoid using dataTest for styling hooks.
   */
  @Prop() dataTest?: string = null;

  /**
   * Emitted whenever the slider value changes via pointer, keyboard or form reset.
   * Use to update controlled state. The detail keeps one shape per type: fill and no-linear always emit a StepOption
   * ({ value: step index, name: value as text, tooltip? }, the dataMarkers item when dataMarkers is set), like bds-slider;
   * range always emits a [start, end] tuple of numbers. Numbers are rounded to the precision of step.
   * Pair with value for controlled usage.
   * Avoid mutating the emitted detail object in place.
   */
  @Event() uaiChange: EventEmitter<UaiSliderChangeDetail>;

  @Watch('dataMarkers')
  @Watch('min')
  @Watch('max')
  @Watch('step')
  protected handleScaleChange(): void {
    this.syncSteps();
    this.syncValueFromProp();
  }

  @Watch('value')
  @Watch('type')
  protected handleValueChange(): void {
    this.syncValueFromProp();
  }

  @Watch('name')
  protected handleNameChange(): void {
    this.syncFormValue();
  }

  componentWillLoad(): void {
    this.initialValue = Array.isArray(this.value) ? [this.value[0], this.value[1]] : this.value;
    if (typeof this.internals?.setFormValue === 'function') {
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

  formResetCallback(): void {
    this.formControl?.reset();
  }

  formDisabledCallback(disabled: boolean): void {
    this.formControl?.setDisabled(disabled);
  }

  formStateRestoreCallback(state: string | null): void {
    if (!state) return;
    const values = state.split(',').map(Number);
    if (values.some((value) => Number.isNaN(value))) return;
    this.value = this.type === 'range' ? [values[0], values[1] ?? values[0]] : values[0];
  }

  private get isDisabled(): boolean {
    return Boolean(this.disabled || this.disabledByForm);
  }

  private restoreInitialValue(): void {
    const initial = this.initialValue;
    this.value = Array.isArray(initial) ? [initial[0], initial[1]] : initial;
    this.syncValueFromProp();
    this.uaiChange.emit(this.type === 'range' ? [...this.rangeValues] : this.toStepOption(this.singleValue));
  }

  private formValue(): UaiFormValue {
    if (this.type !== 'range') return `${this.singleValue}`;
    if (!this.name) return null;
    const data = new FormData();
    data.append(this.name, `${this.rangeValues[0]}`);
    data.append(this.name, `${this.rangeValues[1]}`);
    return data;
  }

  private syncFormValue(): void {
    if (!this.formControl) return;
    const state = this.type === 'range' ? this.rangeValues.join(',') : `${this.singleValue}`;
    this.formControl.setValue(this.formValue(), state);
  }

  /** Rounds to the precision of step (and min), so 0.1 + 0.2 reads 0.3. */
  private round(val: number): number {
    if (this.internalOptions) return Math.round(val);
    const precision = Math.max(decimalsOf(this.getEffectiveStep()), decimalsOf(this.getEffectiveMin()));
    return Number(val.toFixed(precision));
  }

  private getEffectiveMin(): number {
    if (this.internalOptions) return 0;
    return typeof this.min === 'number' && !Number.isNaN(this.min) ? this.min : 0;
  }

  private getEffectiveMax(): number {
    if (this.internalOptions) return Math.max(0, this.internalOptions.length - 1);
    const min = this.getEffectiveMin();
    const max = typeof this.max === 'number' && !Number.isNaN(this.max) ? this.max : 100;
    return max > min ? max : min + 100;
  }

  private getEffectiveStep(): number {
    if (this.internalOptions) return 1;
    return typeof this.step === 'number' && this.step > 0 ? this.step : 1;
  }

  private clamp(val: number): number {
    const min = this.getEffectiveMin();
    const max = this.getEffectiveMax();
    if (Number.isNaN(val)) return min;
    return Math.min(max, Math.max(min, this.round(val)));
  }

  private syncSteps(): void {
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
        } catch {
          this.stepArray = [];
          return;
        }
      } else if (Array.isArray(this.dataMarkers)) {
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
    const items: UaiSliderStepOption[] = [];
    for (let i = 0; i < total; i++) {
      const numericVal = this.round(min + i * step);
      items.push({ value: i, name: `${numericVal}` });
    }
    this.stepArray = items;
  }

  private syncValueFromProp(): void {
    const min = this.getEffectiveMin();
    const max = this.getEffectiveMax();

    if (this.type === 'range') {
      if (Array.isArray(this.value) && this.value.length >= 2) {
        const start = this.clamp(Number(this.value[0]));
        const end = this.clamp(Number(this.value[1]));
        this.rangeValues = start <= end ? [start, end] : [end, start];
      } else {
        const span = max - min;
        const start = this.clamp(min + Math.round(span * 0.2));
        const end = this.clamp(min + Math.round(span * 0.8));
        this.rangeValues = [start, end];
      }
    } else {
      const raw = Array.isArray(this.value) ? this.value[0] : this.value;
      const parsed = raw !== undefined && raw !== null && `${raw}`.trim() !== '' ? Number(raw) : Number.NaN;
      this.singleValue = !Number.isNaN(parsed) ? this.clamp(parsed) : min;
    }
    this.syncFormValue();
  }

  private toPercent(val: number): number {
    const min = this.getEffectiveMin();
    const max = this.getEffectiveMax();
    if (max === min) return 0;
    return ((val - min) * 100) / (max - min);
  }

  private getStepPercent(item: UaiSliderStepOption, index: number): number {
    const numericValue = this.internalOptions ? index : Number(item.name);
    return this.toPercent(numericValue);
  }

  private resolveStepOption(val: number): UaiSliderStepOption | undefined {
    if (this.internalOptions) {
      return this.stepArray[val];
    }
    return this.stepArray.find((item) => Number(item.name) === val);
  }

  // The fill and no-linear payload: always a StepOption, also for values between the generated steps.
  private toStepOption(val: number): UaiSliderStepOption {
    const option = this.resolveStepOption(val);
    if (option) return option;
    return { value: Math.round((val - this.getEffectiveMin()) / this.getEffectiveStep()), name: `${val}` };
  }

  private getTooltipLabel(val: number): string {
    const option = this.resolveStepOption(val);
    if (option) {
      return option.tooltip !== undefined ? option.tooltip : `${option.name}`;
    }
    return `${val}`;
  }

  private getHeaderDisplayValue(): string {
    if (this.valueText !== undefined && this.valueText !== '') {
      return this.valueText;
    }
    if (this.type === 'range') {
      return `${this.rangeValues[0]} – ${this.rangeValues[1]}`;
    }
    const option = this.resolveStepOption(this.singleValue);
    return option ? `${option.name}` : `${this.singleValue}`;
  }

  private handleSingleInput = (event: Event): void => {
    if (this.isDisabled) return;
    const target = event.target as HTMLInputElement;
    const next = this.clamp(Number(target.value));
    this.singleValue = next;
    this.value = next;
    this.syncFormValue();
    this.uaiChange.emit(this.toStepOption(next));
  };

  private handleRangeInput = (thumb: 'start' | 'end') => (event: Event): void => {
    if (this.isDisabled) return;
    const target = event.target as HTMLInputElement;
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

  private handlePointerDown = (thumb: 'start' | 'end') => (): void => {
    if (!this.isDisabled) {
      this.activeThumb = thumb;
      this.isFocused = true;
    }
  };

  private handleFocus = (thumb: 'start' | 'end') => (): void => {
    this.activeThumb = thumb;
    this.isFocused = true;
  };

  private handleBlur = (): void => {
    this.isFocused = false;
  };

  private handleMouseEnter = (): void => {
    if (!this.isDisabled) {
      this.isHovered = true;
    }
  };

  private handleMouseLeave = (): void => {
    this.isHovered = false;
  };

  render() {
    const min = this.getEffectiveMin();
    const max = this.getEffectiveMax();
    const step = this.getEffectiveStep();
    const isRange = this.type === 'range';
    const isNoLinear = this.type === 'no-linear';
    const labels = SLIDER_LABELS[this.language] ?? SLIDER_LABELS.pt_BR;
    const accessibleName = this.ariaLabel || this.headerLabel || labels.defaultLabel;
    const startOnTop = isRange && this.rangeValues[0] === this.rangeValues[1] && this.rangeValues[0] > min;

    const startPercent = isRange ? this.toPercent(this.rangeValues[0]) : 0;
    const endPercent = isRange ? this.toPercent(this.rangeValues[1]) : this.toPercent(this.singleValue);
    const rangeWidth = Math.max(0, endPercent - startPercent);
    const tooltipVisible = Boolean(this.showTooltip && !this.isDisabled && (this.isHovered || this.isFocused));

    const visibleSteps =
      this.stepArray.length <= 12
        ? this.stepArray
        : this.stepArray.filter((_, idx) => idx === 0 || idx === this.stepArray.length - 1);

    return (
      <Host aria-disabled={this.isDisabled ? 'true' : null}>
        <div
          part="root"
          class={{
            slider: true,
            'slider--disabled': Boolean(this.isDisabled),
            'slider--range': isRange,
            'slider--no-linear': isNoLinear,
            'slider--hovered': this.isHovered && !this.isDisabled,
            'slider--focused': this.isFocused && !this.isDisabled,
          }}
        >
          {this.showHeader && (
            <div part="header" class="slider__header">
              <span class="slider__header-label">{this.headerLabel}</span>
              <span class="slider__header-value">{this.getHeaderDisplayValue()}</span>
            </div>
          )}

          <div
            part="control"
            class="slider__control"
            onMouseEnter={this.handleMouseEnter}
            onMouseLeave={this.handleMouseLeave}
          >
            <div part="track" class="slider__track">
              {!isNoLinear && (
                <div
                  part="range"
                  class="slider__range"
                  style={{ left: `${startPercent}%`, width: `${rangeWidth}%` }}
                ></div>
              )}
            </div>

            {isRange ? (
              [
                <div
                  key="thumb-start"
                  part="thumb"
                  class={{
                    slider__thumb: true,
                    'slider__thumb--active': this.activeThumb === 'start',
                  }}
                  style={{ left: `${startPercent}%` }}
                >
                  {tooltipVisible && this.activeThumb === 'start' && (
                    <span part="tooltip" class="slider__tooltip">
                      {this.getTooltipLabel(this.rangeValues[0])}
                    </span>
                  )}
                </div>,
                <div
                  key="thumb-end"
                  part="thumb"
                  class={{
                    slider__thumb: true,
                    'slider__thumb--active': this.activeThumb === 'end',
                  }}
                  style={{ left: `${endPercent}%` }}
                >
                  {tooltipVisible && this.activeThumb === 'end' && (
                    <span part="tooltip" class="slider__tooltip">
                      {this.getTooltipLabel(this.rangeValues[1])}
                    </span>
                  )}
                </div>,
                <input
                  key="input-start"
                  type="range"
                  class={{
                    slider__input: true,
                    'slider__input--start': true,
                    'slider__input--top': startOnTop,
                  }}
                  min={`${min}`}
                  max={`${max}`}
                  step={`${step}`}
                  value={`${this.rangeValues[0]}`}
                  disabled={this.isDisabled}
                  aria-label={`${accessibleName} ${labels.min}`}
                  aria-valuetext={this.getTooltipLabel(this.rangeValues[0])}
                  data-test={this.dataTest ? `${this.dataTest}-start` : undefined}
                  onInput={this.handleRangeInput('start')}
                  onPointerDown={this.handlePointerDown('start')}
                  onFocus={this.handleFocus('start')}
                  onBlur={this.handleBlur}
                />,
                <input
                  key="input-end"
                  type="range"
                  class="slider__input slider__input--end"
                  min={`${min}`}
                  max={`${max}`}
                  step={`${step}`}
                  value={`${this.rangeValues[1]}`}
                  disabled={this.isDisabled}
                  aria-label={`${accessibleName} ${labels.max}`}
                  aria-valuetext={this.getTooltipLabel(this.rangeValues[1])}
                  data-test={this.dataTest ? `${this.dataTest}-end` : undefined}
                  onInput={this.handleRangeInput('end')}
                  onPointerDown={this.handlePointerDown('end')}
                  onFocus={this.handleFocus('end')}
                  onBlur={this.handleBlur}
                />,
              ]
            ) : (
              [
                <div
                  key="thumb-single"
                  part="thumb"
                  class="slider__thumb slider__thumb--active"
                  style={{ left: `${endPercent}%` }}
                >
                  {tooltipVisible && (
                    <span part="tooltip" class="slider__tooltip">
                      {this.getTooltipLabel(this.singleValue)}
                    </span>
                  )}
                </div>,
                <input
                  key="input-single"
                  type="range"
                  class="slider__input"
                  min={`${min}`}
                  max={`${max}`}
                  step={`${step}`}
                  value={`${this.singleValue}`}
                  disabled={this.isDisabled}
                  aria-label={accessibleName}
                  aria-valuetext={this.getTooltipLabel(this.singleValue)}
                  data-test={this.dataTest}
                  onInput={this.handleSingleInput}
                  onPointerDown={this.handlePointerDown('end')}
                  onFocus={this.handleFocus('end')}
                  onBlur={this.handleBlur}
                />,
              ]
            )}
          </div>

          {this.markers && visibleSteps.length > 0 && (
            <div part="markers" class="slider__markers" aria-hidden="true">
              {visibleSteps.map((item) => {
                const stepIndex = this.stepArray.indexOf(item);
                return (
                  <span
                    key={stepIndex}
                    class="slider__tick"
                    style={{ left: `${this.getStepPercent(item, stepIndex)}%` }}
                  ></span>
                );
              })}
            </div>
          )}

          {this.label && visibleSteps.length > 0 && (
            <div part="labels" class="slider__labels" aria-hidden="true">
              {visibleSteps.map((item) => {
                const stepIndex = this.stepArray.indexOf(item);
                const percent = this.getStepPercent(item, stepIndex);
                return (
                  <span
                    key={stepIndex}
                    class={{
                      'slider__step-label': true,
                      'slider__step-label--start': percent <= 0,
                      'slider__step-label--end': percent >= 100,
                    }}
                    style={{ left: `${percent}%` }}
                  >
                    {item.name}
                  </span>
                );
              })}
            </div>
          )}
        </div>
      </Host>
    );
  }
}
