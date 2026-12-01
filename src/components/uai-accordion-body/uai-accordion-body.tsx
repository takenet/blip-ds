import { Component, Element, Host, Method, Prop, State, h } from '@stencil/core';
import { UaiAccordionHeaderSize, accordionOf } from '../uai-accordion/uai-accordion-dom';

/**
 * Content of a uai-accordion, shown while the item is open. Its height follows the content, also when the content
 * changes while open, and its padding follows the size of the header. Use one per accordion, after the header; pair it with uai-accordion-header; avoid fixed heights.
 *
 * @slot - Section content. Use any content; pair it with the header title; avoid another accordion header here.
 * @part body - The animated wrapper of the content.
 * @part content - The padded box around the slot.
 */
@Component({
  tag: 'uai-accordion-body',
  styleUrl: 'uai-accordion-body.scss',
  shadow: true,
})
export class UaiAccordionBody {
  @Element() el!: HTMLElement;

  @State() hasDivisor = true;

  /** Test selector on the content box. Use for automation; pair with semantic queries; avoid styling by it. */
  @Prop() dataTest?: string = null;

  /**
   * Open state mirrored from the owning uai-accordion.
   * @internal
   */
  @Prop({ mutable: true }) expanded = false;

  /**
   * Size copied from the header by the owning uai-accordion; the body has no size of its own.
   * @internal
   */
  @Prop({ mutable: true }) size: UaiAccordionHeaderSize = 'standard';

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

  /** Shows or hides the line below the item. Set by uai-accordion from its divisor; use the accordion or group divisor instead; avoid calling it directly. */
  @Method()
  async divisor(value: boolean): Promise<void> {
    this.hasDivisor = value !== false;
  }

  render() {
    return (
      <Host
        role="region"
        class={{
          'uai-accordion-body--open': this.expanded,
          'uai-accordion-body--divisor': this.hasDivisor,
          'uai-accordion-body--short': this.size === 'short',
        }}
      >
        <div class="body" part="body">
          <div class="body__clip">
            <div class="body__content" part="content" data-test={this.dataTest}>
              <slot></slot>
            </div>
          </div>
        </div>
      </Host>
    );
  }
}
