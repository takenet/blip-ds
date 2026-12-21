'use strict';

var index = require('./index-JW9Yq-qX.js');

const stepCss = () => `:host{padding:8px}:host .step{width:100%;display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}:host .step__content{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}:host .step__content--completed{color:var(--color-content-disable, rgb(89, 89, 89))}:host .step__content--active{color:var(--color-primary, rgb(30, 107, 241));font-weight:bold}:host .step__content--pointer{cursor:pointer}:host .step__content--disabled{cursor:no-drop}:host .step__content__ellipse{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-pack:center;justify-content:center;border-radius:50%;background:var(--color-content-default, rgb(40, 40, 40));margin-right:4px;min-width:24px;min-height:24px}:host .step__content__ellipse ${index.transformTag("bds-typo")},:host .step__content__ellipse ${index.transformTag("bds-icon")}{color:var(--color-surface-0, rgb(255, 255, 255))}:host .step__content__ellipse--completed{background:var(--color-content-ghost, rgb(140, 140, 140))}:host .step__content__ellipse--completed ${index.transformTag("bds-typo")},:host .step__content__ellipse--completed ${index.transformTag("bds-icon")}{color:var(--color-surface-0, rgb(255, 255, 255))}:host .step__content__ellipse--active{background:var(--color-surface-primary, rgb(30, 107, 241))}:host .step__content__ellipse--active ${index.transformTag("bds-typo")},:host .step__content__ellipse--active ${index.transformTag("bds-icon")}{color:var(--color-content-bright, rgb(255, 255, 255))}:host .step__content__ellipse--disabled{background:var(--color-content-ghost, rgb(140, 140, 140))}:host .step__content__ellipse--disabled ${index.transformTag("bds-typo")},:host .step__content__ellipse--disabled ${index.transformTag("bds-icon")}{color:var(--color-surface-0, rgb(255, 255, 255))}:host .step__content__text--completed{color:var(--color-content-ghost, rgb(140, 140, 140))}:host .step__content__text--active{color:var(--color-content-default, rgb(40, 40, 40))}:host .step__content__text--disabled{color:var(--color-content-ghost, rgb(140, 140, 140))}@media (max-width: 780px){:host{display:-ms-flexbox;display:flex;-ms-flex:inherit;flex:inherit}}`;

const BdsStep = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        /**
         * Used to define the last step component on the list
         */
        this.last = false;
        /**
         * Used to complete the step
         */
        this.completed = false;
        /**
         * Used to set the step as active
         */
        this.active = false;
        /**
         * Used to set the step as disabled
         */
        this.disabled = false;
        /**
         * Used to set the index of the steps
         */
        this.index = 0;
        /**
         * Used to set cursor pointer on the step (useful to allow clicks on the steps)
         */
        this.pointer = false;
        /**
         * Data test is the prop to specifically test the component action object.
         */
        this.dataTest = null;
    }
    render() {
        return (index.h("div", { key: '79c261193b92ba1343956f22e32d172dfd97867d', class: "step" }, index.h("div", { key: 'b621953e1641920fd631b7f9c5cadd8b678b1dd1', class: {
                step__content: true,
                'step__content--active': this.active,
                'step__content--completed': this.completed,
                'step__content--disabled': this.disabled,
                'step__content--pointer': this.pointer,
                'step--last': this.last,
            }, "data-test": this.dataTest }, index.h("div", { key: '7dcbec5babd79e7af51211e2101ce95873be1909', class: {
                step__content__ellipse: true,
                'step__content__ellipse--active': this.active,
                'step__content__ellipse--completed': this.completed,
                'step__content__ellipse--disabled': this.disabled,
            } }, this.completed && index.h("bds-icon", { key: '9a06b61d10bce6a6edd5d3d85479e425cad86cf2', name: "true" }), !this.completed && index.h("bds-typo", { key: 'c939e8fba6dc930b3b48fa0135b314d5d0cd0955' }, this.index + 1)), index.h("bds-typo", { key: '094b5ed2c05c4678e090727b3e0df48ba1f0eeaf', variant: "fs-16", class: {
                step__content__text: true,
                'step__content__text--completed': this.completed && !this.active,
                'step__content__text--active': this.active,
                'step__content__text--disabled': this.disabled,
            }, bold: this.active ? 'bold' : 'regular' }, index.h("slot", { key: 'de146fda92814f647b2d7fda29196265de26809c' })))));
    }
    get el() { return index.getElement(this); }
};
BdsStep.style = stepCss();

exports.bds_step = BdsStep;
