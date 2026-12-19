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

/** What the browser focuses by itself (a tabindex makes anything focusable). */
const FOCUSABLE =
  'a[href], area[href], button, input:not([type="hidden"]), select, textarea, summary, iframe, [contenteditable=""], [contenteditable="true"], [tabindex]';

type DescribedElement = HTMLElement & { ariaDescribedByElements?: HTMLElement[] | null };

const tokens = (value: string | null): string[] => (value || '').split(/\s+/).filter(Boolean);

const isCustomElement = (element: Element): boolean => element.tagName.includes('-');

/**
 * The trigger inside a slotted element: the element itself or its first descendant that is focusable or a component.
 * It does not look into the light DOM of a component (the items of a dropdown panel are not the trigger).
 */
const findTrigger = (element: HTMLElement): HTMLElement | null => {
  if (element.matches(FOCUSABLE) || isCustomElement(element)) return element;
  for (const child of Array.from(element.children) as HTMLElement[]) {
    const trigger = findTrigger(child);
    if (trigger) return trigger;
  }
  return null;
};

/**
 * Short supplementary text shown on hover or keyboard focus of the wrapped element.
 * Use for brief hints; pair with UaiThemeProvider; avoid essential information or interactive content.
 *
 * The tip opens in the top layer (Popover API; `position: fixed` where it is missing), in a layer laid over the
 * wrapped element, so a container that scrolls or clips (`overflow`) around it does not cut it.
 *
 * The trigger in the slot (each slotted element or its first focusable descendant, without looking into the light DOM of
 * another component) is described by the tooltip text: the component keeps a hidden copy of the text in its light DOM
 * and adds its id to the trigger's `aria-describedby` (an id does not cross a shadow root). When the trigger is a
 * component (a uai-button), the element that gets the focus inside its shadow root gets the description through
 * `ariaDescribedByElements`. Other elements that get the focus in the slot are not described.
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
  // Not `popover`: in the custom elements build this class is the element itself, and a `popover` field would set the
  // element's own popover attribute in its constructor, which the browser refuses (the element never upgrades).
  private readonly usesPopover = supportsPopover();
  private wrapper?: HTMLElement;
  private layer?: HTMLElement;
  private tip?: HTMLElement;
  private frame = 0;
  /** Whether the layer is open (in the top layer, or shown where the Popover API is missing). */
  private layerOpen = false;
  /** The wrapped element's box the layer was last laid over. */
  private placed?: DOMRect;
  /** Bumped by every open and close: a fade-out that ends after the tooltip reopened does not close it. */
  private closing = 0;
  /**
   * The tooltip text for assistive technologies, a hidden element in the light DOM: an IDREF does not cross a shadow
   * root, so the focusable element in the slot can only be described by an element in its own tree. It stays in the
   * slot (hidden): an element left out of every slot is not in the rendered tree and the browser does not read it.
   */
  private description?: HTMLElement;
  /** Elements that got the description's id in their aria-describedby. */
  private readonly described = new Set<HTMLElement>();
  /** Elements inside a shadow root under the slot (a uai-button's inner button) that got it in ariaDescribedByElements. */
  private readonly reflected = new Set<DescribedElement>();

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
    if (this.description) this.description.textContent = this.textVerify;
  }

  @Watch('maxWidth')
  maxWidthChanged(): void {
    this.maxWidthTooltip = this.maxWidth;
  }

  @Watch('disabled')
  disabledChanged(): void {
    if (this.disabled) this.isVisible = false;
    this.describeTriggers();
  }

  componentDidLoad(): void {
    this.describeTriggers();
  }

  componentDidRender(): void {
    if (this.isVisible) this.openLayer();
    else if (this.layerOpen) this.closeLayerAfterFade();
  }

  disconnectedCallback(): void {
    // Taken out of the page: closed, so being put back and shown again opens it as new.
    this.isVisible = false;
    this.closeLayer();
  }

  /** Lays the layer over the wrapped element, in viewport coordinates: the tip keeps its place around it. */
  private place(): void {
    if (!this.wrapper || !this.layer) return;
    const box = this.wrapper.getBoundingClientRect();
    if (
      box.top === this.placed?.top &&
      box.left === this.placed.left &&
      box.width === this.placed.width &&
      box.height === this.placed.height
    )
      return;
    this.placed = box;
    const style = this.layer.style;
    style.top = `${box.top}px`;
    style.left = `${box.left}px`;
    style.width = `${box.width}px`;
    style.height = `${box.height}px`;
  }

  /**
   * While shown, the layer follows the wrapped element on every frame: a scroll anywhere (also inside a shadow root, as
   * a uai-modal's body, whose scroll does not reach the window), a resize, a reflow or an animation that moves it (a
   * modal opening). It only reads the element's box and writes when it moved; it stops when the tooltip closes.
   */
  private follow(active: boolean): void {
    if (typeof requestAnimationFrame === 'undefined') return;
    cancelAnimationFrame(this.frame);
    this.frame = 0;
    if (!active) return;
    const tick = () => {
      // The wrapped element lost its layout box (a dialog closed around it, display: none above it): nothing to point at,
      // so the tooltip closes and the loop stops. Out of the visible area it still has a box and keeps following.
      if (!this.wrapper?.isConnected || this.wrapper.getClientRects().length === 0) {
        this.frame = 0;
        this.isVisible = false;
        return;
      }
      this.place();
      this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);
  }

  private openLayer(): void {
    this.closing++;
    if (!this.layer) return;
    if (this.layerOpen) return;
    this.placed = undefined;
    this.place();
    this.layerOpen = true;
    // While open, Escape pressed anywhere (the focus may be on an element around the trigger, as a uai-nav-tree item)
    // hides it without moving the focus.
    document.addEventListener('keydown', this.onDocumentKeyDown, true);
    if (this.usesPopover && !this.layer.matches(':popover-open')) this.layer.showPopover();
    this.follow(true);
  }

  private closeLayer(): void {
    this.closing++;
    this.follow(false);
    if (!this.layerOpen) return;
    this.layerOpen = false;
    document.removeEventListener('keydown', this.onDocumentKeyDown, true);
    if (this.usesPopover && this.layer?.matches(':popover-open')) this.layer.hidePopover();
  }

  /**
   * The tip fades out before the layer closes: after the fade that is running ends (or is cancelled), at once when none
   * is (no transition, reduced motion, hidden before it was painted). It waits on the animations' own finish and cancel
   * events, not on promises: a page may replace Promise with a polyfill without allSettled (an older Portal), and the
   * layer would then stay open in the top layer.
   */
  private closeLayerAfterFade(): void {
    const running = this.tip?.getAnimations?.() ?? [];
    if (!running.length) {
      this.closeLayer();
      return;
    }
    const ticket = ++this.closing;
    let left = running.length;
    const ended = () => {
      left -= 1;
      if (left === 0 && ticket === this.closing && !this.isVisible) this.closeLayer();
    };
    running.forEach((animation) => {
      if (animation.playState === 'finished' || animation.playState === 'idle') ended();
      else {
        const once = () => {
          animation.removeEventListener('finish', once);
          animation.removeEventListener('cancel', once);
          ended();
        };
        animation.addEventListener('finish', once);
        animation.addEventListener('cancel', once);
      }
    });
  }

  /**
   * Escape closes the tooltip first and is used up there, as the top overlay (the same rule as UaiOverlay): a modal or
   * overlay below it closes on the next Escape.
   */
  private onDocumentKeyDown = (event: KeyboardEvent): void => {
    if (event.key !== 'Escape' || !this.isVisible) return;
    event.stopPropagation();
    event.preventDefault();
    this.isVisible = false;
  };

  componentWillLoad(): void {
    this.textVerify = formatText(this.tooltipText);
    this.maxWidthTooltip = this.maxWidth;
  }

  /** The description element, put back in the light DOM if the content around it was replaced. */
  private ensureDescription(): HTMLElement {
    if (!this.description) {
      this.description = this.el.ownerDocument.createElement('span');
      this.description.id = `${this.tipId}-description`;
      this.description.className = 'uai-tooltip__description';
      this.description.hidden = true;
    }
    this.description.textContent = this.textVerify;
    if (this.description.parentNode !== this.el) this.el.appendChild(this.description);
    return this.description;
  }

  /**
   * The triggers in the slot, in the light DOM: for each slotted element, itself or its first descendant that is
   * focusable or a component (see findTrigger).
   */
  private triggers(): HTMLElement[] {
    return (Array.from(this.el.children) as HTMLElement[]).flatMap((child) => {
      if (child === this.description || child.hasAttribute('slot')) return [];
      const target = findTrigger(child);
      return target ? [target] : [];
    });
  }

  /** Whether an element is inside the shadow root of a trigger (also through nested shadow roots). */
  private insideTrigger(element: Node, triggers: HTMLElement[]): boolean {
    for (let host = (element.getRootNode() as ShadowRoot).host; host; host = (host.getRootNode() as ShadowRoot).host) {
      if (triggers.includes(host as HTMLElement)) return true;
    }
    return false;
  }

  /** Points the focusable elements in the slot to the description; takes it away from them while disabled. */
  private describeTriggers(): void {
    if (this.disabled) {
      this.undescribe();
      return;
    }
    const description = this.ensureDescription();
    const triggers = this.triggers();
    const focusable = new Set(triggers.filter((element) => element.matches(FOCUSABLE)));
    this.described.forEach((element) => {
      if (!focusable.has(element)) this.removeToken(element, description.id);
    });
    this.reflected.forEach((element) => {
      if (!this.insideTrigger(element, triggers)) this.unreflect(element, description);
    });
    focusable.forEach((element) => this.describe(element));
  }

  /**
   * Describes an element: by id when it is in the description's tree, by ariaDescribedByElements when it is inside a
   * shadow root under the slot (an element may point to one in an ancestor tree; the browser has to support it).
   */
  private describe(element: HTMLElement): void {
    const description = this.ensureDescription();
    if (element.getRootNode() === description.getRootNode()) {
      const ids = tokens(element.getAttribute('aria-describedby'));
      if (!ids.includes(description.id)) element.setAttribute('aria-describedby', [...ids, description.id].join(' '));
      this.described.add(element);
      return;
    }
    const target = element as DescribedElement;
    if (!('ariaDescribedByElements' in target)) return;
    const elements = target.ariaDescribedByElements ?? [];
    if (!elements.includes(description)) target.ariaDescribedByElements = [...elements, description];
    this.reflected.add(target);
  }

  private removeToken(element: HTMLElement, id: string): void {
    const ids = tokens(element.getAttribute('aria-describedby')).filter((token) => token !== id);
    if (ids.length) element.setAttribute('aria-describedby', ids.join(' '));
    else element.removeAttribute('aria-describedby');
    this.described.delete(element);
  }

  private undescribe(): void {
    if (!this.description) return;
    const description = this.description;
    this.described.forEach((element) => this.removeToken(element, description.id));
    this.reflected.forEach((element) => this.unreflect(element, description));
  }

  private unreflect(element: DescribedElement, description: HTMLElement): void {
    const elements = (element.ariaDescribedByElements ?? []).filter((candidate) => candidate !== description);
    element.ariaDescribedByElements = elements.length ? elements : null;
    this.reflected.delete(element);
  }

  private onSlotChange = (): void => this.describeTriggers();

  /**
   * The element that got the focus inside the shadow root of a trigger (the inner button of a uai-button) is described
   * from then on, until the trigger leaves the slot or the tooltip is disabled. Any other element that gets the focus in
   * the slot (a second button, an item of a dropdown panel) is left as it is.
   */
  private onFocusIn = (event: FocusEvent): void => {
    this.setVisibility(true);
    if (this.disabled) return;
    const focused = event.composedPath?.()[0] as HTMLElement | undefined;
    if (focused?.nodeType === 1 && this.insideTrigger(focused, this.triggers())) this.describe(focused);
  };

  private setVisibility(value: boolean): void {
    this.isVisible = this.disabled ? false : value;
  }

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
            onFocusin={this.onFocusIn}
            onFocusout={() => this.setVisibility(false)}
            data-test={this.dataTest}
          >
            <slot onSlotchange={this.onSlotChange} />
          </div>
          <div
            class="tooltip__layer"
            popover={this.usesPopover ? 'manual' : undefined}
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
