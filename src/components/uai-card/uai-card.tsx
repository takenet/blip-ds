import { Component, ComponentInterface, Element, Event, EventEmitter, Host, Prop, State, h } from '@stencil/core';
import { warnDeprecated, warnLegacyValue } from '../../utils/deprecation';

export type UaiCardSize = 'sm' | 'md';
export type UaiCardHeadingTag = 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p';

const SIZES: readonly UaiCardSize[] = ['sm', 'md'];
const HEADING_TAGS: readonly UaiCardHeadingTag[] = ['h2', 'h3', 'h4', 'h5', 'h6', 'p'];

// Activations that start on these elements belong to the child control, not to the card.
const INTERACTIVE_SELECTOR =
  'a[href], button, input, select, textarea, summary, label, [contenteditable="true"], ' +
  '[role="button"], [role="link"], [role="checkbox"], [role="radio"], [role="switch"], [role="menuitem"], [role="tab"], ' +
  '[tabindex]:not([tabindex="-1"])';
/**
 * Structured surface for grouping related information, metrics, charts, and actions.
 * Use with `heading`, `description`, and named slots (`icon`, `actions`, `media`, `footer`) or `uai-card-*` subcomponents;
 * pair with `UaiGrid` for multi-card rows; set `clickable` when the whole card triggers one action (hover lifts the card); cards with their own controls stay passive.
 *
 * @slot - Main body content of the card (metrics, progress bars, charts, text, or `uai-card-body`).
 * @slot media - Optional top media or cover image.
 * @slot icon - Optional leading icon or `uai-icon-box` in the header.
 * @slot header - Optional custom header content or `uai-card-header`.
 * @slot actions - Optional trailing action controls (such as `uai-icon-button`) in the header.
 * @slot footer - Optional footer content or `uai-card-footer`.
 * @part card - The card surface container.
 * @part media - The top media container when rendered.
 * @part header - The header region when rendered.
 * @part body - The main content slot container.
 * @part footer - The footer region when rendered.
 */
@Component({
  tag: 'uai-card',
  styleUrl: 'uai-card.scss',
  shadow: true,
})
export class UaiCard implements ComponentInterface {
  @Element() el!: HTMLElement;

  @State() hasMediaSlot = false;
  @State() hasIconSlot = false;
  @State() hasHeaderSlot = false;
  @State() hasActionsSlot = false;
  @State() hasFooterSlot = false;

  /**
   * Spacing preset of the card layout (`sm` or `md`).
   * Use `sm` for compact KPI/indicator cards and `md` for cards with subtitle or full charts; pair with `heading` and `description`; avoid arbitrary padding overrides.
   */
  @Prop() size?: UaiCardSize = 'sm';

  /**
   * Primary title displayed in the card header.
   * Use a short noun phrase; pair with `description`, `headingTag`, or `slot="actions"`; avoid duplicating a `uai-card-title` inside `slot="header"`.
   */
  @Prop() heading?: string = '';

  /**
   * Semantic HTML tag rendered for `heading` (`h2`, `h3`, `h4`, `h5`, `h6`, or `p`).
   * Use to match the surrounding document outline (`h3` by default); pair with `uai-section-title`; avoid skipping heading levels.
   */
  @Prop() headingTag?: UaiCardHeadingTag = 'h3';

  /**
   * Supporting description displayed below `heading` in the card header.
   * Use to clarify metric scope or period; pair with `heading` and `size="md"`; avoid long paragraphs.
   */
  @Prop() description?: string = '';

  /**
   * Optional cover image URL rendered in the top media region.
   * Use for illustrated or editorial cards; pair with `imageAlt` when informative; avoid combining with `slot="media"`.
   */
  @Prop() imageSrc?: string = null;

  /**
   * Accessible alternative text for `imageSrc` (empty string when decorative).
   * Use to describe informative media; pair with `imageSrc`; avoid repeating the `heading` text.
   */
  @Prop() imageAlt?: string = '';

  /**
   * Explicit CSS height applied to the card host.
   * Use token-based values or `100%` when stretching in a grid; pair with `width`; avoid hardcoded pixel heights that clip dynamic content.
   */
  @Prop() height?: string = null;

  /**
   * Explicit CSS width applied to the card host.
   * Use `100%` or `fit-content` according to layout; pair with `UaiGrid` in multi-column rows; avoid fixed pixel widths in responsive layouts.
   */
  @Prop() width?: string = null;

  /**
   * Automation selector applied to the inner card surface.
   * Use in automated tests; pair with accessible role queries; avoid styling by this attribute.
   */
  @Prop() dataTest?: string = null;

  /**
   * Makes the whole card a single action: focusable, activated by click, Enter or Space, and lifted on hover.
   * Use when the card opens a detail or navigates; pair with `onUaiClick` and a descriptive `heading`; avoid placing other controls inside a clickable card (nested interactive elements); use a passive card with actions instead.
   */
  @Prop({ reflect: true }) clickable?: boolean = false;

  /**
   * @deprecated Selection state does not exist in Figma UAI Card; use an explicit `uai-checkbox` or `uai-radio` inside the card instead.
   */
  @Prop() selectable?: boolean;

  /**
   * @deprecated Selection state does not exist in Figma UAI Card; manage selection with `uai-checkbox` or `uai-radio` instead.
   */
  @Prop() selected?: boolean;

  /**
   * @deprecated UAI Card always uses `--uai-surface-paper`; custom background colors are ignored.
   */
  @Prop() bgColor?: string;

  /**
   * @deprecated UAI Card always uses `--uai-border-default`; custom border colors are ignored.
   */
  @Prop() borderColor?: string;

  /**
   * Emitted when a `clickable` card is activated by click, Enter or Space; not emitted when the activation starts on a control inside the card.
   */
  @Event({ bubbles: true, composed: true }) uaiClick!: EventEmitter<void>;


  componentWillLoad(): void {
    this.warnLegacyProps();
    this.routeLegacySubcomponents();
    this.syncSlotFlags();
  }

  private warnLegacyProps(): void {
    if (this.selectable !== undefined) {
      warnDeprecated('uai-card', 'selectable', 'Use a uai-checkbox or uai-radio inside the card instead.');
    }
    if (this.selected !== undefined) {
      warnDeprecated('uai-card', 'selected', 'Use a uai-checkbox or uai-radio inside the card instead.');
    }
    if (this.bgColor !== undefined) {
      warnDeprecated('uai-card', 'bgColor', 'Surface color is fixed to --uai-surface-paper.');
    }
    if (this.borderColor !== undefined) {
      warnDeprecated('uai-card', 'borderColor', 'Border color is fixed to --uai-border-default.');
    }
  }

  private routeLegacySubcomponents(): void {
    if (!this.el?.children) return;
    Array.from(this.el.children).forEach((child) => {
      if (child.hasAttribute('slot')) return;
      if (child.tagName === 'UAI-CARD-HEADER') child.setAttribute('slot', 'header');
      if (child.tagName === 'UAI-CARD-FOOTER') child.setAttribute('slot', 'footer');
    });
  }

  private syncSlotFlags = (): void => {
    if (!this.el) return;
    this.routeLegacySubcomponents();
    const children = Array.from(this.el.children);
    const hasDirectSlot = (name: string) => children.some((child) => child.getAttribute('slot') === name);
    this.hasMediaSlot = hasDirectSlot('media');
    this.hasIconSlot = hasDirectSlot('icon');
    this.hasHeaderSlot = hasDirectSlot('header');
    this.hasActionsSlot = hasDirectSlot('actions');
    this.hasFooterSlot = hasDirectSlot('footer');
  };

  private surfaceRef?: HTMLElement;

  private startsOnChildControl(event: Event): boolean {
    for (const node of event.composedPath()) {
      if (node === this.surfaceRef) return false;
      if ((node as Node).nodeType === 1 && (node as HTMLElement).matches(INTERACTIVE_SELECTOR)) return true;
    }
    return false;
  }

  private handleClick = (event: MouseEvent): void => {
    if (!this.clickable || this.startsOnChildControl(event)) return;
    this.uaiClick.emit();
  };

  private handleKeyDown = (event: KeyboardEvent): void => {
    if (!this.clickable || event.target !== this.el) return;
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    if (event.repeat) return;
    this.uaiClick.emit();
  };

  private resolveSize(): UaiCardSize {
    const candidate = this.size ?? 'sm';
    if ((SIZES as readonly string[]).includes(candidate)) return candidate as UaiCardSize;
    warnLegacyValue('uai-card', 'size', candidate, 'sm');
    return 'sm';
  }

  private resolveHeadingTag(): UaiCardHeadingTag {
    const candidate = String(this.headingTag ?? 'h3');
    if ((HEADING_TAGS as readonly string[]).includes(candidate)) return candidate as UaiCardHeadingTag;
    warnLegacyValue('uai-card', 'headingTag', candidate, 'h3');
    return 'h3';
  }

  render() {
    const size = this.resolveSize();
    const HeadingTag = this.resolveHeadingTag();
    const hasMedia = Boolean(this.imageSrc) || this.hasMediaSlot;
    const hasHeadingText = Boolean(this.heading && this.heading.trim());
    const hasDescriptionText = Boolean(this.description && this.description.trim());
    const showHeader = hasHeadingText || hasDescriptionText || this.hasIconSlot || this.hasHeaderSlot || this.hasActionsSlot;
    const showFooter = this.hasFooterSlot;

    const hostStyle: Record<string, string> = {};
    if (this.width) hostStyle.width = this.width;
    if (this.height) hostStyle.height = this.height;

    return (
      <Host
        style={hostStyle}
        role={this.clickable ? 'button' : null}
        tabindex={this.clickable ? '0' : null}
        onKeyDown={this.handleKeyDown}
      >
        <div
          part="card"
          data-test={this.dataTest}
          ref={(el) => (this.surfaceRef = el)}
          onClick={this.handleClick}
          class={{
            card: true,
            'card--clickable': this.clickable,
            [`card--size-${size}`]: true,
            'card--has-header': showHeader,
            'card--has-footer': showFooter,
          }}
        >
          {hasMedia ? (
            <div class="card__media" part="media">
              {this.imageSrc ? <img class="card__image" src={this.imageSrc} alt={this.imageAlt ?? ''} /> : null}
              <slot name="media" onSlotchange={this.syncSlotFlags} />
            </div>
          ) : (
            <slot name="media" onSlotchange={this.syncSlotFlags} />
          )}

          {showHeader ? (
            <div
              class={{
                card__header: true,
                'card__header--with-actions': this.hasActionsSlot,
              }}
              part="header"
            >
              {this.hasIconSlot ? (
                <div class="card__icon">
                  <slot name="icon" onSlotchange={this.syncSlotFlags} />
                </div>
              ) : (
                <slot name="icon" onSlotchange={this.syncSlotFlags} />
              )}

              <div class="card__header-main">
                <slot name="header" onSlotchange={this.syncSlotFlags}>
                  {hasHeadingText && <HeadingTag class="card__heading">{this.heading}</HeadingTag>}
                  {hasDescriptionText && <p class="card__description">{this.description}</p>}
                </slot>
              </div>

              {this.hasActionsSlot ? (
                <div class="card__actions">
                  <slot name="actions" onSlotchange={this.syncSlotFlags} />
                </div>
              ) : (
                <slot name="actions" onSlotchange={this.syncSlotFlags} />
              )}
            </div>
          ) : (
            <div class="card__region--empty" hidden>
              <slot name="icon" onSlotchange={this.syncSlotFlags} />
              <slot name="header" onSlotchange={this.syncSlotFlags} />
              <slot name="actions" onSlotchange={this.syncSlotFlags} />
            </div>
          )}

          <div class="card__body" part="body">
            <slot onSlotchange={this.syncSlotFlags} />
          </div>

          {showFooter ? (
            <div class="card__footer" part="footer">
              <slot name="footer" onSlotchange={this.syncSlotFlags} />
            </div>
          ) : (
            <div class="card__region--empty" hidden>
              <slot name="footer" onSlotchange={this.syncSlotFlags} />
            </div>
          )}
        </div>
      </Host>
    );
  }
}
