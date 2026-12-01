import { Component, Element, Event, EventEmitter, Host, Method, Prop, State, Watch, h } from '@stencil/core';
import {
  BODY_TAG,
  HEADER_TAG,
  UaiAccordionItemHost,
  UaiAccordionPartHost,
  ensureId,
  groupOf,
  itemsOf,
  partsOf,
  startsOpen,
} from './uai-accordion-dom';

interface UaiAccordionBodyHost extends UaiAccordionPartHost {
  divisor(value: boolean): Promise<void>;
}

/**
 * One expandable section: a uai-accordion-header that toggles a uai-accordion-body. Use it alone or inside
 * uai-accordion-group; pair each item with one header and one body; avoid hiding content the user needs to compare.
 *
 * The open state lives here. The header and the body only show it: their own methods ask this element.
 *
 * @slot - One uai-accordion-header and one uai-accordion-body. Use them in this order; pair them one to one; avoid other content.
 */
@Component({
  tag: 'uai-accordion',
  styleUrl: 'uai-accordion.scss',
  shadow: true,
})
export class UaiAccordion {
  @Element() el!: HTMLElement;

  private isOpen = false;
  private divisorExplicit = false;
  // Index given by the group (reciveNumber), kept for bds-accordion parity.
  @State() numberElement: number = null;

  /** Opens the item when it loads. Use for the section the user needs first; pair with collapse="single", where only the first item with startOpen opens; avoid changing it after load, which has no effect. */
  @Prop({ reflect: true }) startOpen?: boolean = false;

  /** Line below the item. Use to separate stacked items; pair with the group divisor, which is the default inside a group; set the attribute explicitly to override the group. */
  @Prop({ reflect: true }) divisor?: boolean = true;

  /** Emitted on every toggle: header click, Enter, Space and toggle(). Use to track the user's choice; pair with uaiAccordionOpen/Close for every change; avoid expecting it from open() or close(). */
  @Event() uaiToggle: EventEmitter<{ value: boolean }>;

  /** Emitted whenever the item opens, startOpen included. Use to load content lazily; pair with uaiAccordionClose; avoid reopening the item from the handler. */
  @Event() uaiAccordionOpen: EventEmitter<void>;

  /** Emitted whenever the item closes, also when a single group closes it. Use to release content; pair with uaiAccordionOpen; avoid opening other items from the handler. */
  @Event() uaiAccordionClose: EventEmitter<void>;

  /** Inverts the open state and emits uaiToggle. Use for controls outside the header; pair with uaiToggle; avoid it when the target state is known (use open or close). */
  @Method()
  async toggle(): Promise<void> {
    this.setOpen(!this.isOpen, { toggle: true });
  }

  /** Opens the item without emitting uaiToggle. Use to reveal a section from code; pair with uaiAccordionOpen; avoid it for user toggles. */
  @Method()
  async open(): Promise<void> {
    this.setOpen(true);
  }

  /** Closes the item without emitting uaiToggle. Use to collapse a section from code; pair with uaiAccordionClose; avoid it for user toggles. */
  @Method()
  async close(): Promise<void> {
    this.setOpen(false);
  }

  /**
   * Sets startOpen to false. Kept for bds-accordion parity; it has no visual effect.
   * @deprecated Kept for bds-accordion parity; it has no visual effect. Set startOpen instead.
   */
  @Method()
  async notStart(): Promise<void> {
    this.startOpen = false;
  }

  /**
   * Receives the item index from the group. Kept for bds-accordion parity, with its original spelling.
   * @deprecated Internal to uai-accordion-group; kept for bds-accordion parity.
   */
  @Method()
  async reciveNumber(number: number): Promise<void> {
    this.numberElement = number;
  }

  /**
   * Opens the item for openAll() without closing the other items of a single group.
   * @internal
   */
  @Method()
  async openFromGroup(): Promise<void> {
    this.setOpen(true, { collapse: false });
  }

  @Watch('divisor')
  protected divisorChanged(): void {
    this.divisorExplicit = true;
    this.syncParts();
  }

  componentWillLoad(): void {
    this.divisorExplicit = this.el.hasAttribute('divisor') || this.divisor === false;
    if (this.startOpen && !this.startOpenTakenByEarlierItem()) this.setOpen(true);
  }

  componentDidRender(): void {
    this.syncParts();
  }

  /** In a single group, only the first item with startOpen opens. */
  private startOpenTakenByEarlierItem(): boolean {
    const group = groupOf(this.el);
    if (!group || group.collapse === 'multiple') return false;
    const items = itemsOf(group);
    return items.slice(0, items.indexOf(this.el as UaiAccordionItemHost)).some(startsOpen);
  }

  private get effectiveDivisor(): boolean {
    const group = groupOf(this.el);
    if (this.divisorExplicit || !group || typeof group.divisor !== 'boolean') return this.divisor;
    return group.divisor;
  }

  private setOpen(open: boolean, { toggle = false, collapse = true } = {}): void {
    if (open === this.isOpen) return;
    this.isOpen = open;
    this.syncParts();
    if (open && collapse) this.collapseSiblings();
    if (open) this.uaiAccordionOpen.emit();
    else this.uaiAccordionClose.emit();
    if (toggle) this.uaiToggle.emit({ value: open });
  }

  /** In a single group, opening this item closes the others. It does not emit uaiAccordionCloseAll. */
  private collapseSiblings(): void {
    const group = groupOf(this.el);
    if (!group || group.collapse === 'multiple') return;
    for (const item of itemsOf(group)) if (item !== this.el) item.close();
  }

  /** Mirrors the state on the header and the body, links them for assistive technology, copies the header size to the body and sets the divisor. */
  private syncParts = (): void => {
    const headers = partsOf<UaiAccordionPartHost>(this.el, HEADER_TAG);
    const bodies = partsOf<UaiAccordionBodyHost>(this.el, BODY_TAG);
    const headerIds = headers.map((header) => ensureId(header, 'uai-accordion-header'));
    const bodyIds = bodies.map((body) => ensureId(body, 'uai-accordion-body'));
    const divisor = this.effectiveDivisor;
    const size = headers[0]?.size === 'short' ? 'short' : 'standard';

    for (const header of headers) {
      header.expanded = this.isOpen;
      header.controls = bodyIds.join(' ') || null;
    }
    for (const body of bodies) {
      body.expanded = this.isOpen;
      body.size = size;
      if (headerIds.length) body.setAttribute('aria-labelledby', headerIds[0]);
      body.divisor(divisor);
    }
  };

  render() {
    return (
      <Host>
        <slot onSlotchange={this.syncParts}></slot>
      </Host>
    );
  }
}
