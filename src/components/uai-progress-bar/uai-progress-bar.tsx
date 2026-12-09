import { Component, ComponentInterface, Element, Host, Prop, State, Watch, h } from '@stencil/core';
import { warnDeprecated } from '../../utils/deprecation';
import { observeLabelledbyTargets, resolveLabelledbyText } from '../../utils/uai-a11y';

let progressBarIds = 0;

const clampPercent = (value: unknown): number => {
  if (value === null || value === undefined || value === '') return 0;
  const numeric = typeof value === 'number' ? value : Number(value);
  if (Number.isNaN(numeric)) return 0;
  if (numeric <= 0) return 0;
  if (numeric >= 100) return 100;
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
@Component({
  tag: 'uai-progress-bar',
  styleUrl: 'uai-progress-bar.scss',
  shadow: true,
})
export class UaiProgressBar implements ComponentInterface {
  @Element() el!: HTMLElement;

  @State() isRegression = false;

  @State() private labelledbyText = '';

  private readonly textId = `uai-progress-bar-text-${++progressBarIds}`;

  private stopObservingLabelledby?: () => void;

  /**
   * Completion percentage clamped safely between 0 and 100 (`NaN` is treated as 0).
   * Use numeric progress values from 0 to 100; pair with `text` or `aria-label`; avoid passing unnormalized counts.
   */
  @Prop() percent?: number = 0;

  /**
   * Optional descriptive label rendered alongside the progress bar.
   * Use a short phrase such as `"64% concluído"`; pair with `percent`; avoid long explanations.
   */
  @Prop() text?: string = '';

  /**
   * Accessible name forwarded to the `progressbar` element when no visible `text` is used.
   * Use when `text` is omitted; pair with `percent`; avoid duplicating visible `text`.
   */
  @Prop({ attribute: 'aria-label' }) ariaLabel: string | null = null;

  /**
   * External element ID(s) whose text is resolved as the accessible name of the `progressbar`.
   * Use when an external heading or label describes the bar; pair with valid IDs in the light DOM; avoid pointing to hidden empty nodes.
   */
  @Prop({ attribute: 'aria-labelledby' }) ariaLabelledby?: string = null;

  /**
   * Selector attribute applied to the `progressbar` element for automated tests.
   * Use in automated test suites; pair with `role="progressbar"` queries; avoid styling by this attribute.
   */
  @Prop() dataTest?: string = null;

  /**
   * @deprecated UAI Progress Bar has a single height (`sizing/2xs`) defined in Figma; this prop has no effect.
   */
  @Prop() size?: string;

  /**
   * @deprecated UAI Progress Bar uses a single semantic fill (`accent/ai-start`) defined in Figma; communicate status with `text` or `uai-badge` instead.
   */
  @Prop() color?: string;

  componentWillLoad(): void {
    if (this.size !== undefined) {
      warnDeprecated('uai-progress-bar', 'size', 'UAI Progress Bar uses a single track height (sizing/2xs).');
    }
    if (this.color !== undefined) {
      warnDeprecated('uai-progress-bar', 'color', 'UAI Progress Bar uses a single fill token (accent/ai-start); use text or uai-badge for status.');
    }
  }

  @Watch('ariaLabelledby')
  protected syncLabelledby(): void {
    this.stopObservingLabelledby?.();
    const ids = (this.ariaLabelledby || this.el.getAttribute('aria-labelledby') || '').trim();
    const update = (): void => {
      this.labelledbyText = resolveLabelledbyText(this.el, ids);
    };
    update();
    this.stopObservingLabelledby = observeLabelledbyTargets(this.el, ids, update);
  }

  connectedCallback(): void {
    this.syncLabelledby();
  }

  disconnectedCallback(): void {
    this.stopObservingLabelledby?.();
    this.stopObservingLabelledby = undefined;
  }

  @Watch('percent')
  protected handlePercentChange(newValue: number, oldValue: number): void {
    const next = clampPercent(newValue);
    const previous = clampPercent(oldValue);
    this.isRegression = next < previous;
  }

  render(): HTMLElement {
    const clamped = clampPercent(this.percent);
    const hasText = Boolean(this.text && this.text.trim().length > 0);
    const ariaLabel = (this.ariaLabel || this.el.getAttribute('aria-label') || '').trim();
    const ariaLabelledby = (this.ariaLabelledby || this.el.getAttribute('aria-labelledby') || '').trim();
    const resolvedAriaLabel = ariaLabel || this.labelledbyText || resolveLabelledbyText(this.el, ariaLabelledby);
    const resolvedLabelledby = !resolvedAriaLabel && hasText ? this.textId : '';

    return (
      <Host>
        <div
          class="progress"
          role="progressbar"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow={String(clamped)}
          aria-label={resolvedAriaLabel || undefined}
          aria-labelledby={resolvedLabelledby || undefined}
          data-test={this.dataTest}
        >
          <div class="progress__track" part="track">
            <div
              class={{
                progress__fill: true,
                'progress__fill--instant': this.isRegression,
              }}
              part="fill"
              style={{ width: `${clamped}%` }}
            ></div>
          </div>
          {hasText && (
            <p id={this.textId} class="progress__text">
              {this.text}
            </p>
          )}
        </div>
      </Host>
    );
  }
}
