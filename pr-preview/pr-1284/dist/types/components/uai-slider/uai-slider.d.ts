import { EventEmitter } from '../../stencil-public-runtime';
import { UaiSliderChangeDetail, UaiSliderLanguage, UaiSliderStepOption, UaiSliderType, UaiSliderValue } from './uai-slider-interface';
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
export declare class UaiSlider {
    internals: ElementInternals;
    private disabledByForm;
    private formControl?;
    private initialValue?;
    private stepArray;
    private internalOptions?;
    private singleValue;
    private rangeValues;
    private activeThumb;
    private isHovered;
    private isFocused;
    /**
     * Step increment between selectable values.
     * Use a positive number for discrete intervals; defaults to 1.
     * Pair with min, max and markers when displaying discrete ticks.
     * Avoid zero or negative values.
     */
    step?: number;
    /**
     * Minimum selectable value of the slider.
     * Use together with max to establish the numeric scale.
     * Pair with step to control precision.
     * Avoid setting min greater than or equal to max.
     */
    min?: number;
    /**
     * Maximum selectable value of the slider.
     * Use together with min to establish the numeric scale.
     * Pair with step to control precision.
     * Avoid setting max less than or equal to min.
     */
    max?: number;
    /**
     * Current value of the slider: a single number for fill/no-linear modes, or a [start, end] tuple for range mode.
     * Use controlled state with uaiChange to synchronize external UI.
     * Pair with type="range" when passing a two-element numeric tuple.
     * Avoid passing values outside [min, max].
     */
    value?: UaiSliderValue;
    /**
     * Displays discrete step tick marks below the rail.
     * Use when users benefit from visual anchors along the scale.
     * Pair with step or dataMarkers so tick count stays legible.
     * Avoid enabling on dense scales with dozens of steps.
     */
    markers?: boolean;
    /**
     * Displays step labels below the rail.
     * Use with markers or dataMarkers to expose scale endpoints and steps.
     * Pair with concise text or numeric values to prevent wrapping.
     * Avoid long sentences inside step labels.
     */
    label?: boolean;
    /**
     * Visual and interaction mode of the slider: "fill" (single thumb with active fill), "range" (two thumbs), or "no-linear" (single thumb without active fill).
     * Use "fill" for progressive quantities, "range" for min/max bounds, and "no-linear" for relative positions.
     * Pair "range" with a [start, end] tuple in value.
     * Avoid using "no-linear" when accumulated progress matters.
     */
    type?: UaiSliderType;
    /**
     * Custom discrete step definitions as an array or JSON string of StepOption items.
     * Use when steps map to named tiers (such as plans or qualitative levels).
     * Pair with markers and label to show each tier name and optional tooltip.
     * Avoid malformed JSON strings.
     */
    dataMarkers?: string | UaiSliderStepOption[];
    /**
     * Disables pointer and keyboard interaction and applies disabled styling.
     * Use when the setting cannot be adjusted in the current context.
     * Pair with contextual helper copy explaining why the control is unavailable.
     * Avoid hiding critical current values when disabled.
     */
    disabled?: boolean;
    /**
     * Displays a header row with headerLabel and the current formatted value above the rail.
     * Use to keep the setting name and live readout permanently visible.
     * Pair with headerLabel and optional valueText.
     * Avoid duplicating the same label externally when showHeader is active.
     */
    showHeader?: boolean;
    /**
     * Visible title shown on the left side of the optional header row.
     * Use a short noun phrase naming the controlled parameter.
     * Pair with showHeader={true}.
     * Avoid omitting an accessible label when showHeader is false.
     */
    headerLabel?: string;
    /**
     * Custom formatted readout shown on the right side of the optional header row.
     * Use when units or formatting (such as currency or percentage) are needed.
     * Pair with showHeader={true}; defaults to the current numeric or option value.
     * Avoid contradicting the actual slider value.
     */
    valueText?: string;
    /**
     * Displays a floating value tooltip above the active thumb on hover or focus.
     * Use when users need precise feedback while dragging without a persistent header.
     * Pair with dataMarkers tooltips for qualitative scales.
     * Avoid enabling simultaneously with dense overlays above the rail.
     */
    showTooltip?: boolean;
    /**
     * Name of the value in the submitted form data: the slider joins the parent form (form-associated).
     * Use when submitting the slider inside an HTML form; fill and no-linear submit the current value as one entry
     * (the step index with dataMarkers), range submits two entries under the same name, start then end
     * (read them with formData.getAll(name)). A form reset restores the initial value and a disabled fieldset disables it.
     * Pair with standard form controls.
     * Avoid duplicating names across unrelated sliders in the same form.
     */
    name?: string;
    /**
     * Accessible name for the slider when no visible headerLabel is provided.
     * Use a descriptive label identifying the controlled value for screen readers.
     * Pair with native form semantics when showHeader is false.
     * Avoid leaving the slider without either headerLabel or ariaLabel.
     */
    ariaLabel: string;
    /**
     * Language used for built-in accessible labels such as range minimum and maximum suffixes.
     * Use "pt_BR", "en_US", or "es_ES" to match the surrounding application locale.
     * Pair with type="range" or default fallback accessible names.
     * Avoid unsupported locale codes.
     */
    language?: UaiSliderLanguage;
    /**
     * Test selector forwarded as data-test on the primary range input.
     * Use in automated tests to locate the control reliably.
     * Pair with semantic queries whenever possible.
     * Avoid using dataTest for styling hooks.
     */
    dataTest?: string;
    /**
     * Emitted whenever the slider value changes via pointer, keyboard or form reset.
     * Use to update controlled state. The detail keeps one shape per type: fill and no-linear always emit a StepOption
     * ({ value: step index, name: value as text, tooltip? }, the dataMarkers item when dataMarkers is set), like bds-slider;
     * range always emits a [start, end] tuple of numbers. Numbers are rounded to the precision of step.
     * Pair with value for controlled usage.
     * Avoid mutating the emitted detail object in place.
     */
    uaiChange: EventEmitter<UaiSliderChangeDetail>;
    protected handleScaleChange(): void;
    protected handleValueChange(): void;
    protected handleNameChange(): void;
    componentWillLoad(): void;
    formResetCallback(): void;
    formDisabledCallback(disabled: boolean): void;
    formStateRestoreCallback(state: string | null): void;
    private get isDisabled();
    private restoreInitialValue;
    private formValue;
    private syncFormValue;
    /** Rounds to the precision of step (and min), so 0.1 + 0.2 reads 0.3. */
    private round;
    private getEffectiveMin;
    private getEffectiveMax;
    private getEffectiveStep;
    private clamp;
    private syncSteps;
    private syncValueFromProp;
    private toPercent;
    private getStepPercent;
    private resolveStepOption;
    private toStepOption;
    private getTooltipLabel;
    private getHeaderDisplayValue;
    private handleSingleInput;
    private handleRangeInput;
    private handlePointerDown;
    private handleFocus;
    private handleBlur;
    private handleMouseEnter;
    private handleMouseLeave;
    render(): any;
}
