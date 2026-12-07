'use strict';

var index = require('./index-GTJCA4wH.js');

const uaiStepCss = () => `:host{display:block;min-width:0}.step{--step-accent:transparent;--step-line:var(--uai-border-default, #e4e6e7);--uai-typo-color:currentColor;display:-ms-flexbox;display:flex;-webkit-box-sizing:border-box;box-sizing:border-box;gap:var(--uai-spacing-md, 1rem);color:var(--uai-content-secondary, #5f676d)}.step__number{display:-ms-flexbox;display:flex;-ms-flex:none;flex:none;-ms-flex-direction:column;flex-direction:column;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem)}.step__marker{display:-ms-inline-flexbox;display:inline-flex;-ms-flex:none;flex:none;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;-webkit-box-sizing:border-box;box-sizing:border-box;width:var(--uai-step-marker-size, var(--uai-sizing-xl, 2rem));height:var(--uai-step-marker-size, var(--uai-sizing-xl, 2rem));border-radius:var(--uai-radius-lg, 0.75rem);border:var(--uai-border-width-default, 1px) solid var(--uai-content-disabled, #848e94);color:var(--uai-content-disabled, #848e94)}.step--active .step__marker{border-color:var(--uai-content-secondary, #5f676d);background:var(--uai-content-secondary, #5f676d);color:var(--uai-content-inverse, #ffffff)}.step--completed .step__marker{border-color:var(--uai-content-primary, #242729);background:var(--uai-content-primary, #242729);color:var(--uai-content-inverse, #ffffff)}.step--active{--step-line:var(--uai-content-secondary, #5f676d);--step-accent:var(--uai-content-disabled, #848e94)}.step--completed{--step-line:var(--uai-content-primary, #242729);--step-accent:var(--uai-content-primary, #242729)}.step__content{display:-ms-flexbox;display:flex;-ms-flex:1 1 0px;flex:1 1 0;-ms-flex-direction:column;flex-direction:column;-ms-flex-pack:center;justify-content:center;min-width:0}.step__heading{color:var(--uai-content-primary, #242729)}.step__description{color:var(--uai-content-secondary, #5f676d)}.step--pointer{cursor:pointer}.step--pointer:focus-visible{outline:var(--uai-border-width-thick, 2px) solid var(--uai-border-ring, #242729);outline-offset:calc(-1 * var(--uai-spacing-3xs, 0.125rem))}.step--disabled{cursor:not-allowed}.step--disabled .step__heading,.step--disabled .step__description{color:var(--uai-content-disabled, #848e94)}:host([orientation=vertical]) .step{-ms-flex-align:stretch;align-items:stretch}:host([orientation=vertical]) .step__number{padding-bottom:var(--uai-spacing-xs, 0.5rem)}:host([orientation=vertical]) .step__line{-ms-flex:1 1 0px;flex:1 1 0;min-height:var(--uai-sizing-lg, 1.5rem);border-left:var(--uai-border-width-default, 1px) solid var(--step-line)}:host([orientation=vertical]) .step__content{-ms-flex-pack:start;justify-content:flex-start;gap:var(--uai-spacing-xs, 0.5rem);padding-bottom:var(--uai-spacing-lg, 1.5rem)}:host([orientation=vertical]) .step__heading{padding:var(--uai-spacing-2xs, 0.25rem) 0}:host([orientation=horizontal]) .step{-ms-flex-align:center;align-items:center;padding:var(--uai-spacing-lg, 1.5rem);border-bottom:var(--uai-border-width-thick, 2px) solid var(--step-accent)}:host([orientation=horizontal]) .step__description{display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2}`;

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
        return (index.h(index.Host, { key: '90b4e810da093a63c742bb61e8779eb0235ca35c', role: "listitem", "aria-current": this.active ? 'step' : undefined, "aria-disabled": this.disabled ? 'true' : undefined }, index.h("div", { key: 'c38c457d671c715b5eb7c9c48b6a5f97068f0a97', class: {
                step: true,
                [`step--${state}`]: true,
                'step--disabled': this.disabled,
                'step--pointer': this.pointer && !this.disabled,
            }, "data-test": this.dataTest, role: this.interactive ? 'button' : undefined, tabindex: this.interactive ? 0 : undefined, onClick: this.select, onKeyDown: this.onKeyDown }, index.h("div", { key: '93f8990c86ec45f91a5682a5f8fd7ee985264396', class: "step__number" }, index.h("span", { key: '3d0d1b928062c56c8472577110ca0da3241c03b0', class: "step__marker", "aria-hidden": "true" }, state === 'completed' ? (index.h("uai-icon", { name: "check", size: "medium" })) : (index.h("uai-typo", { tag: "span", variant: "body-base", bold: "medium", margin: false }, this.index + 1))), vertical && !this.last && index.h("span", { key: '2289bb7652375838524a9367133a4b3b1ee81531', class: "step__line", "aria-hidden": "true" })), index.h("div", { key: '592530eb5bb7d01960f03936f84798a2664f7bfe', class: "step__content" }, index.h("uai-typo", { key: '761d3a57f566a33f1826a933029b2f7995dbe120', tag: "span", variant: "title-md", bold: "semibold", margin: false, class: "step__heading" }, index.h("slot", { key: '49507e73e49776768a4f213f88ac3055faf8abb0', name: "heading" }, this.heading)), index.h("div", { key: '144a717be2b47ffb0f71a506a39ab4396fecbf3e', class: "step__description" }, index.h("uai-typo", { key: 'e2ed9898f4611d1cc998121ea1e72f31fc8d3933', tag: "span", variant: "body-base", margin: false }, index.h("slot", { key: '2754beb47d80825eab99aa4d328557a23e1cd926', name: "description" }, this.description)))))));
    }
};
UaiStep.style = uaiStepCss();

exports.uai_step = UaiStep;
