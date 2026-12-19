import { Build, Component, Element, Event, EventEmitter, Host, Method, Prop, State, Watch, h } from '@stencil/core';
import { warnDeprecated, warnLegacyValue, warnOnce } from '../../utils/deprecation';
import { UaiOverlay, UaiOverlayAlign, UaiOverlayCloseReason, UaiOverlaySide } from '../../utils/uai-overlay';
import { isTag } from '../../utils/tag-name';

export type UaiDropdownPosition =
  'auto' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'top-center' | 'bottom-center';
export type UaiDropdownActiveMode = 'click' | 'hover';

interface Placement {
  side?: UaiOverlaySide;
  align?: UaiOverlayAlign;
}

// `left` aligns the panel to the start of the activator and `right` to its end, as in bds-dropdown.
// The `*-center` values of bds-dropdown keep their side and let the alignment follow the room available.
const PLACEMENTS: Record<string, Placement> = {
  auto: {},
  'top-left': { side: 'top', align: 'start' },
  'top-right': { side: 'top', align: 'end' },
  'bottom-left': { side: 'bottom', align: 'start' },
  'bottom-right': { side: 'bottom', align: 'end' },
  'top-center': { side: 'top' },
  'bottom-center': { side: 'bottom' },
};

/**
 * Floating panel opened by an activator, with an optional fixed header, a scrollable body and an optional fixed footer.
 * Use for filters, pickers and short forms next to a trigger; pair with uai-button as the activator and
 * UaiThemeProvider; avoid it for a plain list of choices (use uai-select) or for blocking tasks (use uai-modal).
 *
 * @slot activator - The element that opens the panel, usually a uai-button. Use a native button or uai-button so it takes the focus.
 * @slot header - Optional fixed header, such as a title and a search field. Hidden while empty.
 * @slot - Panel body. It scrolls when the content is taller than the room available.
 * @slot footer - Optional fixed footer with the actions. Hidden while empty.
 * @slot dropdown-activator - Deprecated alias of `activator`, kept from bds-dropdown. When the slotted element is a
 * wrapper (such as a div), its first child is the activator, as in bds-dropdown. Use `activator`.
 * @slot dropdown-content - Deprecated alias of the default slot, kept from bds-dropdown. Use the default slot.
 * @part panel - The floating panel.
 * @part header - The header area.
 * @part body - The scrollable body.
 * @part footer - The footer area.
 */
@Component({
  tag: 'uai-dropdown',
  styleUrl: 'uai-dropdown.scss',
  shadow: true,
})
export class UaiDropdown {
  @Element() el!: HTMLElement;

  /** Opens or closes the panel. Use for declarative control; pair with uaiToggle. Avoid toggling it on every render. */
  @Prop({ mutable: true, reflect: true }) open?: boolean = false;

  /**
   * Where the panel opens: 'auto' picks the side and alignment with the room available; the others fix the side
   * (top or bottom) and the alignment with the activator (left aligns to its start, right to its end). The panel
   * still flips or moves when it would leave the screen. 'top-center' and 'bottom-center' come from bds-dropdown: they
   * fix the side and leave the alignment automatic. Use 'auto' unless the layout needs a fixed side.
   */
  @Prop() position?: UaiDropdownPosition = 'auto';

  /**
   * How the activator opens the panel. Only 'click' is supported; 'hover' is kept for compatibility and behaves as
   * 'click'.
   * @deprecated The panel opens on click only.
   */
  @Prop() activeMode?: UaiDropdownActiveMode = 'click';

  /** Panel width in rem, e.g. `24` for 24rem. Use for narrower or wider panels; the panel never exceeds the screen. Defaults to 21. */
  @Prop() width?: number;

  /**
   * Accessible name of the panel. Without it, the panel is named by the first heading slotted into `header`
   * (h1 to h6, role="heading" or uai-typo with an h tag). Use a short noun phrase when the header has no title.
   */
  @Prop() label?: string;

  /** Test selector on the panel. Use for automation; pair with semantic queries. Avoid styling by it. */
  @Prop() dataTest?: string = null;

  /** Emitted when the panel opens or closes, with `value` true when it opened. Use to sync external state. */
  @Event({ bubbles: true, composed: true }) uaiToggle!: EventEmitter<{ value: boolean }>;

  /** Opens the panel when closed and closes it when open. Use for imperative control; pair with uaiToggle. */
  @Method()
  async toggle(): Promise<void> {
    this.open = !this.open;
  }

  /** Opens the panel. Use when opening from code, for example after an async load. */
  @Method()
  async setOpen(): Promise<void> {
    this.open = true;
  }

  /** Closes the panel. Use to close it from an action inside the panel, such as Save. */
  @Method()
  async setClose(): Promise<void> {
    this.open = false;
  }

  /** Whether something is slotted into `header` and `footer`. The wrappers stay hidden while empty. */
  @State() hasHeader = false;
  @State() hasFooter = false;

  private overlay?: UaiOverlay;
  private activatorEl?: HTMLElement;
  private panelEl?: HTMLElement;

  @Watch('open')
  protected openChanged(open: boolean): void {
    this.uaiToggle.emit({ value: open });
  }

  @Watch('position')
  protected positionChanged(): void {
    this.overlay?.setPlacement(this.placement());
  }

  componentWillLoad(): void {
    if (this.activeMode === 'hover') {
      warnDeprecated('uai-dropdown', 'activeMode', 'The panel opens on click; hover is not supported.');
    }
    this.warnLegacySlots();
    this.hasHeader = this.hasSlotted('header');
    this.hasFooter = this.hasSlotted('footer');
  }

  componentDidLoad(): void {
    this.createOverlay();
    // The first render happens before the overlay exists, so a dropdown that starts open is opened here, without
    // taking the focus away from the page.
    this.syncOverlay(false);
  }

  // Moving the element in the DOM (a keyed list in React, for example) disconnects and reconnects it: the overlay is
  // destroyed on disconnect, so it is created again here.
  connectedCallback(): void {
    if (this.overlay || !this.activatorEl || !this.panelEl) return;
    this.createOverlay();
    this.syncOverlay(false);
  }

  componentDidRender(): void {
    this.syncOverlay();
    this.syncActivatorAria();
    if (Build.isDev && !this.accessibleName()) {
      warnOnce(
        'uai-dropdown',
        'accessible-name',
        'The panel has no accessible name. Set label or slot a heading into the header.',
      );
    }
  }

  disconnectedCallback(): void {
    this.overlay?.destroy();
    this.overlay = undefined;
  }

  private createOverlay(): void {
    if (!this.activatorEl || !this.panelEl) return;
    this.overlay = new UaiOverlay({
      trigger: this.activatorEl,
      panel: this.panelEl,
      onClose: this.onOverlayClose,
      ...this.placement(),
    });
  }

  private placement(): Placement {
    const placement = PLACEMENTS[this.position];
    if (placement) return placement;
    warnLegacyValue('uai-dropdown', 'position', this.position, 'auto');
    return {};
  }

  private hasSlotted(name: string): boolean {
    return Array.from(this.el.children).some((child) => child.getAttribute('slot') === name);
  }

  // A heading slotted into the header names the panel when there is no label. aria-labelledby cannot point from the
  // Shadow DOM to an element in the page, so the heading text is used as the aria-label.
  private accessibleName(): string | undefined {
    if (this.label) return this.label;
    const heading = Array.from(this.el.children).find(
      (child) =>
        child.getAttribute('slot') === 'header' &&
        (/^H[1-6]$/.test(child.tagName) ||
          child.getAttribute('role') === 'heading' ||
          (isTag(child, 'uai-typo') && /^h[1-6]$/.test(child.getAttribute('tag') || ''))),
    );
    const text = heading?.textContent?.trim();
    return text || undefined;
  }

  private warnLegacySlots = (): void => {
    if (this.hasSlotted('dropdown-activator')) {
      warnDeprecated('uai-dropdown', 'slot="dropdown-activator"', 'Use slot="activator".');
    }
    if (this.hasSlotted('dropdown-content')) {
      warnDeprecated('uai-dropdown', 'slot="dropdown-content"', 'Put the panel content in the default slot.');
    }
  };

  // The legacy `dropdown-activator` slot of bds-dropdown takes a wrapper whose first child is the activator; an element
  // that takes the focus itself (a button, a uai-button) is used as is.
  private activator(): HTMLElement | undefined {
    const children = Array.from(this.el.children) as HTMLElement[];
    const current = children.find((child) => child.getAttribute('slot') === 'activator');
    if (current) return current;
    const legacy = children.find((child) => child.getAttribute('slot') === 'dropdown-activator');
    if (!legacy) return undefined;
    const wrapper = /^(DIV|SPAN)$/.test(legacy.tagName) && !legacy.hasAttribute('tabindex');
    return wrapper && legacy.firstElementChild ? (legacy.firstElementChild as HTMLElement) : legacy;
  }

  // Opens and closes the floating panel to match `open`. Closing from the outside (Escape, a click elsewhere, the
  // activator leaving the screen) comes back through onOverlayClose.
  // `focus` moves the focus into the panel so Tab starts inside it; it is off when the dropdown starts open.
  private syncOverlay(focus = true): void {
    const overlay = this.overlay;
    if (!overlay) return;
    if (this.open && !overlay.isOpen) {
      overlay.open();
      if (focus) this.panelEl?.focus({ preventScroll: true });
    } else if (!this.open && overlay.isOpen) {
      overlay.close('api');
    }
    if (this.open) overlay.update();
  }

  private syncActivatorAria(): void {
    const activator = this.activator();
    if (!activator) return;
    activator.setAttribute('aria-haspopup', 'dialog');
    activator.setAttribute('aria-expanded', this.open ? 'true' : 'false');
  }

  // An activator slotted after the first render announces the popup right away, not only after the next render.
  private onActivatorSlotChange = (): void => {
    this.warnLegacySlots();
    this.syncActivatorAria();
  };

  private onOverlayClose = (reason: UaiOverlayCloseReason): void => {
    if (this.open) this.open = false;
    if (reason === 'escape') this.focusActivator();
  };

  // A uai-button keeps its native button in the Shadow DOM and exposes setFocus(); other activators take the focus
  // themselves.
  private focusActivator(): void {
    const activator = this.activator() as (HTMLElement & { setFocus?: () => Promise<void> }) | undefined;
    if (!activator) return;
    if (typeof activator.setFocus === 'function') void activator.setFocus();
    else activator.focus({ preventScroll: true });
  }

  // Tabbing out of the dropdown (to anything that is not the activator or the panel) closes it.
  private onFocusout = (event: FocusEvent): void => {
    const next = event.relatedTarget as Node | null;
    if (this.open && next && !this.el.contains(next)) this.open = false;
  };

  private onSlotChange = (name: 'header' | 'footer') => (event: Event) => {
    const slot = event.target as HTMLSlotElement;
    const filled =
      typeof slot.assignedElements === 'function' ? slot.assignedElements().length > 0 : this.hasSlotted(name);
    if (name === 'header') this.hasHeader = filled;
    else this.hasFooter = filled;
  };

  render(): HTMLElement {
    const width = Number(this.width);
    const panelWidth = this.width != null && Number.isFinite(width) && width > 0 ? width : undefined;

    return (
      <Host onFocusout={this.onFocusout}>
        <div class="dropdown__activator" ref={(el) => (this.activatorEl = el)} onClick={() => this.toggle()}>
          <slot name="activator" onSlotchange={this.onActivatorSlotChange}></slot>
          <slot name="dropdown-activator" onSlotchange={this.onActivatorSlotChange}></slot>
        </div>
        <div
          class="dropdown__panel"
          part="panel"
          role="dialog"
          tabindex="-1"
          aria-label={this.accessibleName()}
          data-test={this.dataTest}
          style={panelWidth ? { '--dropdown-width': `${panelWidth}rem` } : undefined}
          ref={(el) => (this.panelEl = el)}
        >
          <div class={{ dropdown__header: true, 'dropdown__header--empty': !this.hasHeader }} part="header">
            <slot name="header" onSlotchange={this.onSlotChange('header')}></slot>
          </div>
          <div class="dropdown__body" part="body">
            <slot></slot>
            <slot name="dropdown-content" onSlotchange={this.warnLegacySlots}></slot>
          </div>
          <div class={{ dropdown__footer: true, 'dropdown__footer--empty': !this.hasFooter }} part="footer">
            <slot name="footer" onSlotchange={this.onSlotChange('footer')}></slot>
          </div>
        </div>
      </Host>
    );
  }
}
