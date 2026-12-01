import { Component, Element, Event, EventEmitter, h, Method, Prop, State, Watch } from '@stencil/core';
import { isTag } from '../../utils/tag-name';

/**
 * @deprecated Use uai-accordion with UaiThemeProvider for tokenized styling.
 */
@Component({
  tag: 'bds-accordion',
  styleUrl: 'accordion.scss',
  shadow: true,
})
export class Accordion {
  private accGroup?: HTMLBdsAccordionGroupElement = null;
  private accheaders?: HTMLBdsAccordionHeaderElement = null;
  private accBodies?: HTMLBdsAccordionBodyElement = null;

  @Element() private element: HTMLElement;

  @State() isOpen?: boolean = false;
  @State() numberElement?: number = null;
  @State() condition?: boolean = false;

  @Event() bdsToggle?: EventEmitter<{ value: boolean }>;
  @Event() bdsAccordionOpen?: EventEmitter<void>;
  @Event() bdsAccordionClose?: EventEmitter<void>;

  @Prop({ reflect: true }) startOpen?: boolean = false;
  @Prop({ reflect: true }) divisor?: boolean = true;

  @Method()
  async toggle() {
    this.isOpen = !this.isOpen;
    this.bdsToggle.emit({ value: this.isOpen });
  }

  @Method()
  async open() {
    this.accheaders?.open();
    this.accBodies?.open();
    this.isOpen = true;
  }

  @Method()
  async close() {
    this.accheaders?.close();
    this.accBodies?.close();
    this.isOpen = false;
  }

  @Method()
  async notStart() {
    this.startOpen = false;
  }

  @Method()
  async reciveNumber(number) {
    this.numberElement = number;
  }

  @Watch('isOpen')
  isOpenChanged(value): void {
    if (value) {
      if (this.accGroup.collapse == 'single' && this.condition === false) {
        this.accGroup?.closeAll(this.numberElement);
      }
      this.accheaders?.open();
      this.accBodies?.open();
      this.bdsAccordionOpen.emit();
    } else {
      this.accheaders?.close();
      this.accBodies?.close();
      this.bdsAccordionClose.emit();
    }
    this.condition = false;
  }

  @Watch('divisor')
  divisorChanged(newValue: boolean): void {
    const accordionBody = this.element.querySelector('bds-accordion-body') as HTMLBdsAccordionBodyElement;
    if (accordionBody) {
      (accordionBody as any).divisor(newValue);
    }
  }

  componentWillLoad() {
    this.accGroup =
      isTag(this.element.parentElement, 'bds-accordion-group') &&
      (this.element.parentElement as HTMLBdsAccordionGroupElement);
    this.accheaders = this.element.querySelector('bds-accordion-header') as HTMLBdsAccordionHeaderElement;
    this.accBodies = this.element.querySelector('bds-accordion-body') as HTMLBdsAccordionBodyElement;

    // Passar a prop divisor para o AccordionBody
    const accordionBody = this.element.querySelector('bds-accordion-body') as HTMLBdsAccordionBodyElement;
    if (accordionBody) {
      (accordionBody as any).divisor(this.divisor);
    }

    if (this.startOpen === true) {
      this.condition = true;
      this.isOpen = true;
    }
  }

  render() {
    return (
      <div class="accordion_group">
        <slot></slot>
      </div>
    );
  }
}
