import { Component, Event, EventEmitter, Host, Prop, h } from '@stencil/core';

export type UaiStepOrientation = 'horizontal' | 'vertical';
export type UaiStepSize = 'standard' | 'short';

/**
 * One stage of a UaiStepper, with a numbered marker, a title and an optional description.
 * Use inside uai-stepper, which sets its orientation, number and position; avoid it outside a stepper.
 *
 * @slot heading - Step title. Use for rich content; pair with no heading prop, which it replaces.
 * @slot description - Step description. Use for rich content; pair with no description prop, which it replaces.
 */
@Component({
  tag: 'uai-step',
  styleUrl: 'uai-step.scss',
  shadow: true,
})
export class UaiStep {
  /** Step title. Use a short noun phrase; pair with description for details; avoid long sentences. */
  @Prop() heading?: string = null;

  /** Step description. Use for one or two lines of detail; pair with heading; in the horizontal stepper it is cut at two lines. */
  @Prop() description?: string = null;

  /** Layout of the step. Set by the stepper from its orientation; avoid setting it by hand. */
  @Prop({ reflect: true, mutable: true }) orientation?: UaiStepOrientation = 'horizontal';

  /** Density of the step. Set by the stepper from its size; avoid setting it by hand. */
  @Prop({ reflect: true, mutable: true }) size?: UaiStepSize = 'standard';

  /** Marks the last step, which draws no connector in the vertical layout. Set by the stepper; avoid setting it by hand. */
  @Prop({ reflect: true, mutable: true }) last?: boolean = false;

  /** Marks the stage as done and shows a check. Use with setCompletedStep; the active step wins over completed. */
  @Prop({ reflect: true, mutable: true }) completed?: boolean = false;

  /** Marks the current stage. Use with setActiveStep; avoid more than one active step. */
  @Prop({ reflect: true, mutable: true }) active?: boolean = false;

  /** Makes the step unavailable. Use for stages that cannot be reached yet; avoid combining it with pointer. */
  @Prop({ reflect: true }) disabled?: boolean = false;

  /** Position of the step, starting at 0. Set by the stepper; avoid setting it by hand. */
  @Prop({ mutable: true }) index?: number = 0;

  /** Makes the step clickable and focusable, announcing uaiStepSelect. Use for steps the person can go back to; set by the stepper when navigable; ignored on disabled steps. */
  @Prop({ reflect: true }) pointer?: boolean = false;

  /** Data test is the prop to specifically test the component action object. */
  @Prop() dataTest?: string = null;

  /** Index of the step when the person selects it by click, Enter or Space. Only fires when the step is clickable (pointer) and not disabled. */
  @Event() uaiStepSelect!: EventEmitter<number>;

  private get interactive(): boolean {
    return !!this.pointer && !this.disabled;
  }

  private select = (): void => {
    if (this.interactive) this.uaiStepSelect.emit(this.index);
  };

  private onKeyDown = (event: KeyboardEvent): void => {
    if (!this.interactive || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    this.select();
  };

  private get state(): 'active' | 'completed' | 'pending' {
    if (this.active) return 'active';
    if (this.completed) return 'completed';
    return 'pending';
  }

  render() {
    const state = this.state;
    const vertical = this.orientation === 'vertical';
    const short = this.size === 'short';

    return (
      <Host role="listitem" aria-current={this.active ? 'step' : undefined} aria-disabled={this.disabled ? 'true' : undefined}>
        <div
          class={{
            step: true,
            [`step--${state}`]: true,
            'step--disabled': this.disabled,
            'step--pointer': this.pointer && !this.disabled,
          }}
          data-test={this.dataTest}
          role={this.interactive ? 'button' : undefined}
          tabindex={this.interactive ? 0 : undefined}
          onClick={this.select}
          onKeyDown={this.onKeyDown}
        >
          <div class="step__number">
            <span class="step__marker" aria-hidden="true">
              {state === 'completed' ? (
                <uai-icon name="check" size="medium"></uai-icon>
              ) : (
                <uai-typo tag="span" variant="body-base" bold="medium" margin={false}>
                  {this.index + 1}
                </uai-typo>
              )}
            </span>
            {vertical && !this.last && <span class="step__line" aria-hidden="true"></span>}
          </div>
          <div class="step__content">
            <uai-typo
              tag="span"
              variant={short ? 'title-sm' : 'title-md'}
              bold="semibold"
              margin={false}
              class="step__heading"
            >
              <slot name="heading">{this.heading}</slot>
            </uai-typo>
            {!short && (
              <div class="step__description">
                <uai-typo tag="span" variant="body-base" margin={false}>
                  <slot name="description">{this.description}</slot>
                </uai-typo>
              </div>
            )}
          </div>
          {!vertical && short && !this.last && <span class="step__connector" aria-hidden="true"></span>}
        </div>
      </Host>
    );
  }
}
