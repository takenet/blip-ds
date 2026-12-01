import { Component, Element, Host, Method, Prop, State, Watch, forceUpdate, h } from '@stencil/core';
import { UaiIconColor } from '../uai-icon/uai-icon';
import { UaiAccordionHeaderSize, accordionOf } from '../uai-accordion/uai-accordion-dom';
import { warnLegacyValue } from '../../utils/deprecation';

const ICON_COLORS: string[] = [
  'content-primary',
  'content-secondary',
  'content-disabled',
  'content-inverse',
  'content-link',
  'feedback-info',
  'feedback-success',
  'feedback-warning',
  'feedback-error',
];

const SIZES: UaiAccordionHeaderSize[] = ['standard', 'short'];

type AriaReflection = HTMLElement & { ariaControlsElements?: Element[] | null };

/**
 * Heading of a uai-accordion. The toggle (leading, title and default slot) is the only element with role="button":
 * click, Enter or Space toggle the item. The actions slot sits outside it, so its buttons are never nested
 * interactive content. Use one per accordion, before the body; pair it with accordionTitle; avoid more than two actions.
 *
 * @slot - Summary between the title and the arrow, inside the clickable area (caption, content/secondary). Use for short text or status; pair with accordionTitle; avoid buttons and links here (use actions).
 * @slot actions - Item actions (e.g. Copiar JSON), after the summary and before the arrow, outside the clickable area. Use UaiButton or UaiIconButton size="short", at most two, with aria-label when icon-only; pair with a specific label; avoid more than two (use a "more options" dropdown).
 * @part header - The row with the toggle, the actions and the arrow. It has the hover overlay and the focus ring.
 * @part toggle - The role="button" element: leading avatar or icon, title and the default slot.
 * @part actions - The container of the actions slot. Hidden when the slot is empty.
 * @part arrow - The 32 pixel area of the arrow. Hidden from assistive technology and not focusable.
 */
@Component({
  tag: 'uai-accordion-header',
  styleUrl: 'uai-accordion-header.scss',
  shadow: true,
})
export class UaiAccordionHeader {
  @Element() el!: HTMLElement;

  private toggleEl?: HTMLElement;

  @State() hasActions = false;

  /** Title of the section, on one line with ellipsis. Use a short name; pair with icon or avatar when it helps scanning; avoid long sentences. */
  @Prop() accordionTitle?: string = null;

  /** Leading UAI icon name, shown only without avatar. Use to identify the section; pair with accordionTitle; avoid icons without meaning. */
  @Prop() icon?: string = null;

  /** Color of the icon and the arrow: 'inherit', a UAI icon color (e.g. content-secondary) or a CSS color. Use the content colors; pair with icon; avoid color as the only meaning. */
  @Prop() iconColor?: string = 'inherit';

  /** Avatar name; the avatar takes priority over icon. Use for people or bots; pair with avatarThumb; avoid it together with icon. */
  @Prop() avatarName?: string = null;

  /** Avatar image URL; the avatar takes priority over icon. Use with avatarName as fallback; pair with avatarName; avoid decorative images. */
  @Prop() avatarThumb?: string = null;

  /** Header size: standard (64 pixels, default) or short (40 pixels, for dense UIs). The body follows it. Use short in inspectors and side panels; pair with size="short" actions; avoid mixing sizes in one group. */
  @Prop({ reflect: true }) size?: UaiAccordionHeaderSize = 'standard';

  /** Test selector on the header row. Use for automation; pair with semantic queries; avoid styling by it. */
  @Prop() dataTest?: string = null;

  /**
   * Open state mirrored from the owning uai-accordion.
   * @internal
   */
  @Prop({ mutable: true }) expanded = false;

  /**
   * Ids of the bodies this header controls, set by the owning uai-accordion.
   * @internal
   */
  @Prop({ mutable: true }) controls: string = null;

  /** Toggles the owning uai-accordion, which emits uaiToggle. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion. */
  @Method()
  async toggle(): Promise<void> {
    const accordion = accordionOf(this.el);
    if (accordion) await accordion.toggle();
    else this.expanded = !this.expanded;
  }

  /** Opens the owning uai-accordion. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion. */
  @Method()
  async open(): Promise<void> {
    const accordion = accordionOf(this.el);
    if (accordion) await accordion.open();
    else this.expanded = true;
  }

  /** Closes the owning uai-accordion. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion. */
  @Method()
  async close(): Promise<void> {
    const accordion = accordionOf(this.el);
    if (accordion) await accordion.close();
    else this.expanded = false;
  }

  @Watch('size')
  protected sizeChanged(): void {
    const accordion = accordionOf(this.el);
    if (accordion) forceUpdate(accordion);
  }

  componentWillLoad(): void {
    this.hasActions = Array.from(this.el.children).some((child) => child.getAttribute('slot') === 'actions');
  }

  componentDidRender(): void {
    this.linkBodies();
  }

  private get resolvedSize(): UaiAccordionHeaderSize {
    if (SIZES.includes(this.size)) return this.size;
    warnLegacyValue('uai-accordion-header', 'size', this.size, 'standard');
    return 'standard';
  }

  /**
   * aria-controls on an element inside the shadow root cannot name ids of the light DOM, so the bodies are linked by
   * element reference (ARIA element reflection), which may point to elements of an ancestor tree.
   */
  private linkBodies(): void {
    const toggle = this.toggleEl as AriaReflection;
    if (!toggle || !('ariaControlsElements' in toggle)) return;
    const root = this.el.getRootNode() as Document | ShadowRoot;
    const bodies = (this.controls || '')
      .split(' ')
      .filter(Boolean)
      .map((id) => root.getElementById?.(id))
      .filter(Boolean);
    toggle.ariaControlsElements = bodies.length ? bodies : null;
  }

  private isInActions(event: Event): boolean {
    return event.composedPath().some((target) => (target as HTMLElement).classList?.contains('header__actions'));
  }

  /** Click on the toggle, the arrow or the header padding toggles; click on an action does not. */
  private onClick = (event: MouseEvent): void => {
    if (this.isInActions(event)) return;
    this.toggle();
  };

  private onKeyDown = (event: KeyboardEvent): void => {
    if (event.target !== this.toggleEl) return;
    if (event.key === 'Enter') {
      event.preventDefault();
      this.toggle();
    } else if (event.key === ' ') {
      // Like a native button: Space does not scroll on keydown and toggles on keyup.
      event.preventDefault();
    }
  };

  private onKeyUp = (event: KeyboardEvent): void => {
    if (event.target === this.toggleEl && event.key === ' ') {
      event.preventDefault();
      this.toggle();
    }
  };

  private onActionsSlotChange = (event: Event): void => {
    this.hasActions = (event.target as HTMLSlotElement).assignedElements().length > 0;
  };

  private iconColorProps(): { color?: UaiIconColor; style?: { [key: string]: string } } {
    const color = this.iconColor;
    if (!color || color === 'inherit') return {};
    if (ICON_COLORS.includes(color)) return { color: color as UaiIconColor };
    return { style: { color } };
  }

  render() {
    const size = this.resolvedSize;
    const iconSize = size === 'short' ? 'small' : 'medium';
    const iconColor = this.iconColorProps();
    const hasAvatar = !!(this.avatarName || this.avatarThumb);
    return (
      <Host class={{ 'uai-accordion-header--open': this.expanded, [`uai-accordion-header--${size}`]: true }}>
        <div class="header" part="header" data-test={this.dataTest} onClick={this.onClick}>
          <div
            class="header__toggle"
            part="toggle"
            role="button"
            tabindex="0"
            aria-expanded={this.expanded ? 'true' : 'false'}
            ref={(el) => (this.toggleEl = el)}
            onKeyDown={this.onKeyDown}
            onKeyUp={this.onKeyUp}
          >
            {hasAvatar ? (
              <uai-avatar
                class="header__leading"
                name={this.avatarName}
                thumbnail={this.avatarThumb}
                size={size === 'short' ? 'micro' : 'extra-small'}
              ></uai-avatar>
            ) : (
              this.icon && <uai-icon class="header__leading" name={this.icon} size={iconSize} {...iconColor}></uai-icon>
            )}
            {this.accordionTitle && <span class="header__title">{this.accordionTitle}</span>}
            <div class="header__slot">
              <slot></slot>
            </div>
          </div>
          <div class={{ header__actions: true, 'header__actions--empty': !this.hasActions }} part="actions">
            <slot name="actions" onSlotchange={this.onActionsSlotChange}></slot>
          </div>
          <span class="header__arrow" part="arrow" aria-hidden="true">
            <uai-icon name="arrow-down" size={iconSize} {...iconColor}></uai-icon>
          </span>
        </div>
      </Host>
    );
  }
}
