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
        return (index.h("div", { key: '3cccf7a52de432a9244466d6cb94a3ee11763a9e', class: "step" }, index.h("div", { key: '18d5dbc5ac4a8113be7166ebf3351a6ae96b1a3c', class: {
                step__content: true,
                'step__content--active': this.active,
                'step__content--completed': this.completed,
                'step__content--disabled': this.disabled,
                'step__content--pointer': this.pointer,
                'step--last': this.last,
            }, "data-test": this.dataTest }, index.h("div", { key: '4676fe49c50c94a26e2afc5f232919827155ee79', class: {
                step__content__ellipse: true,
                'step__content__ellipse--active': this.active,
                'step__content__ellipse--completed': this.completed,
                'step__content__ellipse--disabled': this.disabled,
            } }, this.completed && index.h("bds-icon", { key: 'be6473bfde598822ca58e8840052846530deda23', name: "true" }), !this.completed && index.h("bds-typo", { key: '9cc64c1e2be72939d335d1846e6f8ddeede416a6' }, this.index + 1)), index.h("bds-typo", { key: '4a1ef89a9267626fc04a89bc2a43666e40142fbd', variant: "fs-16", class: {
                step__content__text: true,
                'step__content__text--completed': this.completed && !this.active,
                'step__content__text--active': this.active,
                'step__content__text--disabled': this.disabled,
            }, bold: this.active ? 'bold' : 'regular' }, index.h("slot", { key: '9ee201af8d1a4b70c3596713d210317b3c1c13c5' })))));
    }
    get el() { return index.getElement(this); }
};
BdsStep.style = stepCss();

exports.bds_step = BdsStep;
