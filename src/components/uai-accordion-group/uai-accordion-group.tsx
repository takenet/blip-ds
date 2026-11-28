import { Component, Element, Event, EventEmitter, Host, Method, Prop, Watch, forceUpdate, h } from '@stencil/core';
import { UaiAccordionCollapse, itemsOf } from '../uai-accordion/uai-accordion-dom';

/**
 * Stack of uai-accordion items that share the collapse rule and the divisor. Use it for two or more related
 * sections; pair it with uai-accordion items; avoid nesting groups inside items.
 *
 * Its items are the uai-accordion elements whose closest group is this one, with no other accordion between them.
 *
 * @slot - uai-accordion items. Use only accordions here; pair each with a header and a body; avoid other interactive content.
 */
@Component({
  tag: 'uai-accordion-group',
  styleUrl: 'uai-accordion-group.scss',
  shadow: true,
})
export class UaiAccordionGroup {
  @Element() el!: HTMLElement;

  /** single: opening an item closes the others; multiple: each item is independent. Use single for long sections; pair multiple with openAll and closeAll; avoid single when users compare sections. */
  @Prop() collapse?: UaiAccordionCollapse = 'single';

  /** Default line below every item. Use to separate stacked items; pair with the item divisor attribute, which overrides it; avoid turning it off without other separation. */
  @Prop() divisor?: boolean = true;

  /** Emitted when closeAll() is called. Use to sync controls outside the group; pair with closeAll; avoid expecting it when a single group closes the other items. */
  @Event() uaiAccordionCloseAll: EventEmitter<void>;

  /** Emitted when openAll() is called. Use to sync controls outside the group; pair with openAll; avoid opening items from the handler. */
  @Event() uaiAccordionOpenAll: EventEmitter<void>;

  /** Closes every item; in single, skips the item at actNumber. Use for a "close all" control; pair with uaiAccordionCloseAll; avoid it to close one item (use its close()). */
  @Method()
  async closeAll(actNumber?: number): Promise<void> {
    this.uaiAccordionCloseAll.emit();
    itemsOf(this.el).forEach((item, index) => {
      if (this.collapse === 'multiple' || actNumber !== index) item.close();
    });
  }

  /** Opens every item, also in single; in single, skips the item at actNumber. Use for an "open all" control; pair with uaiAccordionOpenAll; avoid it in long groups. */
  @Method()
  async openAll(actNumber?: number): Promise<void> {
    this.uaiAccordionOpenAll.emit();
    itemsOf(this.el).forEach((item, index) => {
      if (this.collapse === 'multiple' || actNumber !== index) item.openFromGroup();
    });
  }

  @Watch('divisor')
  protected divisorChanged(): void {
    itemsOf(this.el).forEach((item) => forceUpdate(item));
  }

  componentWillRender(): void {
    itemsOf(this.el).forEach((item, index) => item.reciveNumber(index));
  }

  render() {
    return (
      <Host>
        <slot></slot>
      </Host>
    );
  }
}
