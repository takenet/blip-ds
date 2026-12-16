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
        return (index.h("div", { key: 'e7c57670c841c4471f875539b355ab91d3717059', class: "step" }, index.h("div", { key: '2e9351db38c2560ed4e11e22d5fdb024a7a4a338', class: {
                step__content: true,
                'step__content--active': this.active,
                'step__content--completed': this.completed,
                'step__content--disabled': this.disabled,
                'step__content--pointer': this.pointer,
                'step--last': this.last,
            }, "data-test": this.dataTest }, index.h("div", { key: 'a19498155a248127b4081aec6b92ba6cb8ea9879', class: {
                step__content__ellipse: true,
                'step__content__ellipse--active': this.active,
                'step__content__ellipse--completed': this.completed,
                'step__content__ellipse--disabled': this.disabled,
            } }, this.completed && index.h("bds-icon", { key: '9e90c63c61517816a11cbbaa82a80ab322a2a696', name: "true" }), !this.completed && index.h("bds-typo", { key: '0ed4da8a663b8334e64b4cbfb6762c89cf8cb942' }, this.index + 1)), index.h("bds-typo", { key: '0c65e9d746e99401bd6825b3724341ee54f6b585', variant: "fs-16", class: {
                step__content__text: true,
                'step__content__text--completed': this.completed && !this.active,
                'step__content__text--active': this.active,
                'step__content__text--disabled': this.disabled,
            }, bold: this.active ? 'bold' : 'regular' }, index.h("slot", { key: 'ec173b879651a28a86e55dec358db415580a67ba' })))));
    }
    get el() { return index.getElement(this); }
};
BdsStep.style = stepCss();

exports.bds_step = BdsStep;
