'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiStepCss = () => `:host{display:block;min-width:0}.step{--step-accent:transparent;--step-line:var(--uai-border-default, #e4e6e7);--uai-typo-color:currentColor;display:-ms-flexbox;display:flex;-webkit-box-sizing:border-box;box-sizing:border-box;gap:var(--uai-spacing-md, 1rem);color:var(--uai-content-secondary, #5f676d)}.step__number{display:-ms-flexbox;display:flex;-ms-flex:none;flex:none;-ms-flex-direction:column;flex-direction:column;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem)}.step__marker{display:-ms-inline-flexbox;display:inline-flex;-ms-flex:none;flex:none;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;-webkit-box-sizing:border-box;box-sizing:border-box;width:var(--uai-step-marker-size, var(--uai-sizing-xl, 2rem));height:var(--uai-step-marker-size, var(--uai-sizing-xl, 2rem));border-radius:var(--uai-radius-lg, 0.75rem);border:var(--uai-border-width-default, 1px) solid var(--uai-content-disabled, #848e94);color:var(--uai-content-disabled, #848e94)}.step--active .step__marker{border-color:var(--uai-content-primary, #242729);background:var(--uai-content-primary, #242729);color:var(--uai-content-inverse, #ffffff)}.step--completed .step__marker{border-color:var(--uai-content-secondary, #5f676d);background:var(--uai-content-secondary, #5f676d);color:var(--uai-content-inverse, #ffffff)}.step--active{--step-line:var(--uai-content-primary, #242729);--step-accent:var(--uai-content-secondary, #5f676d)}.step--active .step__description{color:var(--uai-content-primary, #242729)}.step--completed{--step-line:var(--uai-content-disabled, #848e94);--step-accent:var(--uai-content-disabled, #848e94)}.step--completed .step__heading{color:var(--uai-content-secondary, #5f676d)}.step__content{display:-ms-flexbox;display:flex;-ms-flex:1 1 0px;flex:1 1 0;-ms-flex-direction:column;flex-direction:column;-ms-flex-pack:center;justify-content:center;min-width:0}.step__heading{color:var(--uai-content-primary, #242729)}.step__description{color:var(--uai-content-secondary, #5f676d)}.step--pointer{cursor:pointer}.step--pointer:focus-visible{outline:var(--uai-border-width-thick, 2px) solid var(--uai-border-ring, #242729);outline-offset:calc(-1 * var(--uai-spacing-3xs, 0.125rem))}.step--disabled{cursor:not-allowed}.step--disabled .step__heading,.step--disabled .step__description{color:var(--uai-content-disabled, #848e94)}:host([orientation=vertical]) .step{-ms-flex-align:stretch;align-items:stretch}:host([orientation=vertical]) .step__number{padding-bottom:var(--uai-spacing-xs, 0.5rem)}:host([orientation=vertical]) .step__line{-ms-flex:1 1 0px;flex:1 1 0;min-height:var(--uai-sizing-lg, 1.5rem);border-left:var(--uai-border-width-default, 1px) solid var(--step-line)}:host([orientation=vertical]) .step__content{-ms-flex-pack:start;justify-content:flex-start;gap:var(--uai-spacing-xs, 0.5rem);padding-bottom:var(--uai-spacing-md, 1rem)}:host([orientation=vertical]) .step__heading{padding:0}:host([orientation=vertical][size=short]) .step__content{gap:0;padding-bottom:var(--uai-spacing-lg, 1.5rem)}:host([orientation=vertical][size=short]) .step__heading{padding:var(--uai-spacing-2xs, 0.25rem) 0}:host([orientation=horizontal]) .step{-ms-flex-align:center;align-items:center;height:100%;padding:var(--uai-spacing-lg, 1.5rem);border-bottom:var(--uai-border-width-thick, 2px) solid var(--step-accent)}:host([orientation=horizontal]) .step__description{display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2}:host([orientation=horizontal][size=short]) .step{padding:var(--uai-spacing-sm, 0.75rem) var(--uai-spacing-md, 1rem);border-bottom:none}:host([orientation=horizontal][size=short]) .step__content{-ms-flex:0 0 auto;flex:0 0 auto}:host([orientation=horizontal][size=short]) .step__heading{white-space:nowrap}:host([orientation=horizontal][size=short]) .step__connector{-ms-flex:1 1 0px;flex:1 1 0;min-width:var(--uai-sizing-lg, 1.5rem);border-top:var(--uai-border-width-default, 1px) solid var(--step-line)}`;

const UaiStep = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiStepSelect = index.createEvent(this, "uaiStepSelect");
        /** Step title. Use a short noun phrase; pair with description for details; avoid long sentences. */
        this.heading = null;
        /** Step description. Use for one or two lines of detail; pair with heading; in the horizontal stepper it is cut at two lines. */
        this.description = null;
        /** Layout of the step. Set by the stepper from its orientation; avoid setting it by hand. */
        this.orientation = 'horizontal';
        /** Density of the step. Set by the stepper from its size; avoid setting it by hand. */
        this.size = 'standard';
        /** Marks the last step, which draws no connector in the vertical layout. Set by the stepper; avoid setting it by hand. */
        this.last = false;
        /** Marks the stage as done and shows a check. Use with setCompletedStep; the active step wins over completed. */
        this.completed = false;
        /** Marks the current stage. Use with setActiveStep; avoid more than one active step. */
        this.active = false;
        /** Makes the step unavailable. Use for stages that cannot be reached yet; avoid combining it with pointer. */
        this.disabled = false;
        /** Position of the step, starting at 0. Set by the stepper; avoid setting it by hand. */
        this.index = 0;
        /** Makes the step clickable and focusable, announcing uaiStepSelect. Use for steps the person can go back to; set by the stepper when navigable; ignored on disabled steps. */
        this.pointer = false;
        /** Data test is the prop to specifically test the component action object. */
        this.dataTest = null;
        this.select = () => {
            if (this.interactive)
                this.uaiStepSelect.emit(this.index);
        };
        this.onKeyDown = (event) => {
            if (!this.interactive || (event.key !== 'Enter' && event.key !== ' '))
                return;
            event.preventDefault();
            this.select();
        };
    }
    get interactive() {
        return !!this.pointer && !this.disabled;
    }
    get state() {
        if (this.active)
            return 'active';
        if (this.completed)
            return 'completed';
        return 'pending';
    }
    render() {
        const state = this.state;
        const vertical = this.orientation === 'vertical';
        const short = this.size === 'short';
        return (index.h(index.Host, { key: '7b5c9cda592c63750f91c84dc7f472fb5f36ed34', role: "listitem", "aria-current": this.active ? 'step' : undefined, "aria-disabled": this.disabled ? 'true' : undefined }, index.h("div", { key: 'b066de9e1347658e89b054ec07428eda2cb1e9a1', class: {
                step: true,
                [`step--${state}`]: true,
                'step--disabled': this.disabled,
                'step--pointer': this.pointer && !this.disabled,
            }, "data-test": this.dataTest, role: this.interactive ? 'button' : undefined, tabindex: this.interactive ? 0 : undefined, onClick: this.select, onKeyDown: this.onKeyDown }, index.h("div", { key: 'b458add1bc55e37bc5ec2a5dab79e37a7fe3464d', class: "step__number" }, index.h("span", { key: '98f3b10091e90fe4f034d42e7127d59ceb0c5943', class: "step__marker", "aria-hidden": "true" }, state === 'completed' ? (index.h("uai-icon", { name: "check", size: "medium" })) : (index.h("uai-typo", { tag: "span", variant: "body-base", bold: "medium", margin: false }, this.index + 1))), vertical && !this.last && index.h("span", { key: 'd6ef32bf004ea5f5d779f14757e5d0f01208dc38', class: "step__line", "aria-hidden": "true" })), index.h("div", { key: '8d83c9acb37470219d9f266fc76acc62d6794d3f', class: "step__content" }, index.h("uai-typo", { key: 'd68f19443e85721d5c8695ac692fadcf3662281c', tag: "span", variant: short ? 'title-sm' : 'title-md', bold: "semibold", margin: false, class: "step__heading" }, index.h("slot", { key: 'dc59dde288db30baac817430e302abd4f3a65f3c', name: "heading" }, this.heading)), !short && (index.h("div", { key: 'b374f9d088186e8d370de69b2b631eb587b6afce', class: "step__description" }, index.h("uai-typo", { key: '991918b6ba531513cc765062ee36897beec90ff9', tag: "span", variant: "body-base", margin: false }, index.h("slot", { key: '73927b7b90cbc13f8fac823ebaaeff8d5aa5ef98', name: "description" }, this.description))))), !vertical && short && !this.last && index.h("span", { key: 'd0592e9538ecf0f27a1c0a27749b1f48f7feb1a9', class: "step__connector", "aria-hidden": "true" }))));
    }
};
UaiStep.style = uaiStepCss();

exports.uai_step = UaiStep;
