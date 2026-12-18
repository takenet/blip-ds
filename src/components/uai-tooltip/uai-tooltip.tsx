import { Component, Element, Host, Method, Prop, State, Watch, h } from '@stencil/core';
import { warnLegacyValue } from '../../utils/deprecation';
import { supportsPopover } from '../../utils/uai-overlay';

export type UaiTooltipPositionType =
  | 'top-center'
  | 'top-left'
  | 'top-right'
  | 'left-center'
  | 'left-top'
  | 'left-bottom'
  | 'bottom-center'
  | 'bottom-right'
  | 'bottom-left'
  | 'right-center'
  | 'right-top'
  | 'right-bottom';

const POSITIONS: readonly UaiTooltipPositionType[] = [
  'top-center',
  'top-left',
  'top-right',
  'left-center',
  'left-top',
  'left-bottom',
  'bottom-center',
  'bottom-right',
  'bottom-left',
  'right-center',
  'right-top',
  'right-bottom',
];

let tooltipIds = 0;

const formatText = (text: string): string => (text ? text.replace(/<br>/gi, '\r\n') : '');

/**
 * Short supplementary text shown on hover or keyboard focus of the wrapped element.
 * Use for brief hints; pair with UaiThemeProvider; avoid essential information or interactive content.
 *
 * The tip opens in the top layer (Popover API; `position: fixed` where it is missing), in a layer laid over the
 * wrapped element, so a container that scrolls or clips (`overflow`) around it does not cut it.
 *
 * @slot - The element that triggers the tooltip.
 * @part tip - The floating tooltip container.
 */
@Component({
  tag: 'uai-tooltip',
  styleUrl: 'uai-tooltip.scss',
  shadow: true,
})
export class UaiTooltip {
  @Element() el!: HTMLElement;

  @State() isVisible = false;
  @State() textVerify: string;
  @State() maxWidthTooltip: string;

  private readonly tipId = `uai-tooltip-${++tooltipIds}`;
  private readonly popover = supportsPopover();
  private wrapper?: HTMLElement;
  private layer?: HTMLElement;
  private tip?: HTMLElement;
  private frame = 0;
  private following = false;

  /** Tooltip text; <br> breaks the line. Use short hints; pair with the wrapped element; avoid essential information. */
  @Prop({ mutable: true }) tooltipText = 'Tooltip';

  /** Prevents the tooltip from showing. Use when the wrapped element is unavailable; pair with explanatory text elsewhere. */
  @Prop({ reflect: true }) disabled? = false;

  /** Placement relative to the wrapped element. Use the side with free space; avoid covering related content. */
  @Prop() position: UaiTooltipPositionType = 'left-center';

  /** Maximum tooltip width as a CSS length. Defaults to the width/tooltip token; use for long text; avoid widths narrower than the content needs. */
  @Prop() maxWidth?: string = null;

  /** Test selector on the trigger wrapper. Use for automation; pair with semantic queries. Avoid styling by it. */
  @Prop() dataTest?: string = null;

  /** Shows the tooltip. Use for imperative control; pair with invisible. Avoid calling it while disabled. */
  @Method()
  async visible(): Promise<void> {
    this.isVisible = true;
  }

  /** Hides the tooltip. Use for imperative control; pair with visible. Avoid leaving it open after the task ends. */
  @Method()
  async invisible(): Promise<void> {
    this.isVisible = false;
  }

  @Watch('tooltipText')
  tooltipTextChanged(): void {
    this.textVerify = formatText(this.tooltipText);
  }

  @Watch('maxWidth')
  maxWidthChanged(): void {
    this.maxWidthTooltip = this.maxWidth;
  }

  @Watch('disabled')
  disabledChanged(): void {
    if (this.disabled) this.isVisible = false;
  }

  @Watch('isVisible')
  isVisibleChanged(visible: boolean): void {
    if (visible) this.openLayer();
    else this.closeLayerAfterFade();
  }

  disconnectedCallback(): void {
    this.follow(false);
    this.closeLayer();
  }

  /** Lays the layer over the wrapped element, in viewport coordinates: the tip keeps its place around it. */
  private place = (): void => {
    if (!this.wrapper || !this.layer) return;
    const box = this.wrapper.getBoundingClientRect();
    const style = this.layer.style;
    style.top = `${box.top}px`;
    style.left = `${box.left}px`;
    style.width = `${box.width}px`;
    style.height = `${box.height}px`;
  };

  private schedule = (): void => {
    cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame(this.place);
  };

  /** While shown, the layer follows the wrapped element through any scroll and resize. */
  private follow(active: boolean): void {
    if (active === this.following || typeof window === 'undefined') return;
    this.following = active;
    const method = active ? 'addEventListener' : 'removeEventListener';
    window[method]('scroll', this.schedule, { capture: true, passive: true } as AddEventListenerOptions);
    window[method]('resize', this.schedule, { passive: true } as AddEventListenerOptions);
    if (!active) cancelAnimationFrame(this.frame);
  }

  private openLayer(): void {
    if (!this.layer) return;
    this.place();
    if (this.popover && !this.layer.matches(':popover-open')) this.layer.showPopover();
    this.follow(true);
  }

  private closeLayer(): void {
    if (this.popover && this.layer?.matches(':popover-open')) this.layer.hidePopover();
  }

  /** The tip fades out before the layer leaves the top layer (at once without a transition). */
  private closeLayerAfterFade(): void {
    this.follow(false);
    const tip = this.tip;
    const duration =
      tip && typeof getComputedStyle === 'function' ? parseFloat(getComputedStyle(tip).transitionDuration) : 0;
    if (!tip || !duration) {
      this.closeLayer();
      return;
    }
    const done = (event: TransitionEvent) => {
      if (event.target !== tip) return;
      tip.removeEventListener('transitionend', done);
      if (!this.isVisible) this.closeLayer();
    };
    tip.addEventListener('transitionend', done);
  }

  componentWillLoad(): void {
    this.textVerify = formatText(this.tooltipText);
    this.maxWidthTooltip = this.maxWidth;
  }

  private setVisibility(value: boolean): void {
    this.isVisible = this.disabled ? false : value;
  }

  private onKeyDown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape' && this.isVisible) this.isVisible = false;
  };

  render(): HTMLElement {
    const position = POSITIONS.find((candidate) => candidate === this.position) || 'left-center';
    if (position !== this.position) warnLegacyValue('uai-tooltip', 'position', this.position, position);

    return (
      <Host>
        <div class="tooltip__wrapper" ref={(element) => (this.wrapper = element)}>
          <div
            class="tooltip__trigger"
            onMouseEnter={() => this.setVisibility(true)}
            onMouseLeave={() => this.setVisibility(false)}
            onFocusin={() => this.setVisibility(true)}
            onFocusout={() => this.setVisibility(false)}
            onKeyDown={this.onKeyDown}
            data-test={this.dataTest}
            aria-describedby={this.tipId}
          >
            <slot />
          </div>
          <div
            class="tooltip__layer"
            popover={this.popover ? 'manual' : undefined}
            ref={(element) => (this.layer = element)}
          >
            <div
              id={this.tipId}
              ref={(element) => (this.tip = element)}
              part="tip"
              role="tooltip"
              class={{
                tooltip__tip: true,
                [`tooltip__tip--${position}`]: true,
                'tooltip__tip--visible': this.isVisible,
              }}
              style={{ maxWidth: this.maxWidthTooltip }}
            >
              <uai-typo class="tooltip__text" tag="span" variant="caption" margin={false}>
                {this.textVerify}
              </uai-typo>
            </div>
          </div>
        </div>
      </Host>
    );
  }
}
