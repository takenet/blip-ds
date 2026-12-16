import { t as transformTag, r as registerInstance, c as createEvent, h, H as Host, g as getElement } from './index-DUwG7Zwx.js';
import { i as isTag } from './tag-name-rZFUllgd.js';

const uaiStepperCss = () => `:host{display:-ms-flexbox;display:flex;-webkit-box-sizing:border-box;box-sizing:border-box;width:100%}:host([orientation=horizontal]){-ms-flex-align:stretch;align-items:stretch;border-bottom:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7)}:host([orientation=horizontal]) ::slotted(${transformTag("uai-step")}){-ms-flex:1 1 0px;flex:1 1 0}:host([orientation=horizontal][size=short]){-ms-flex-align:center;align-items:center;border-bottom:none}:host([orientation=horizontal][size=short]) ::slotted(${transformTag("uai-step")}:not([last])){-ms-flex:1 0 auto;flex:1 0 auto}:host([orientation=horizontal][size=short]) ::slotted(${transformTag("uai-step")}[last]){-ms-flex:0 0 auto;flex:0 0 auto}:host([orientation=vertical]){-ms-flex-direction:column;flex-direction:column;-ms-flex-align:stretch;align-items:stretch}:host([orientation=vertical][size=short]){gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiStepper = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        this.uaiStepChange = createEvent(this, "uaiStepChange");
        /** Layout of the steps: a row with a state bar under each step, or a column with connectors. Use vertical for long labels or narrow areas; avoid unsupported values. */
        this.orientation = 'horizontal';
        /** Density of the steps: standard shows title and description, while short omits descriptions and draws inline horizontal connectors. Use short for compact headers; pair with orientation; avoid mixing sizes in the same flow. */
        this.size = 'standard';
        /** Lets the person click any enabled step, completed or not, to go back or jump. Use for flows where earlier answers can be reviewed; pair with disabled on unreachable steps; avoid it when order is mandatory. */
        this.navigable = false;
        this.syncSteps = () => {
            const steps = this.steps;
            steps.forEach((step, index) => {
                step.index = index;
                step.last = index === steps.length - 1;
                if (this.navigable)
                    step.pointer = true;
                step.orientation = this.orientation === 'vertical' ? 'vertical' : 'horizontal';
                step.size = this.size === 'short' ? 'short' : 'standard';
            });
        };
    }
    navigableChanged() {
        this.steps.forEach((step) => (step.pointer = this.navigable));
    }
    async stepSelected(event) {
        if (!this.navigable || !this.steps.includes(event.target))
            return;
        event.stopPropagation();
        const previousIndex = await this.getActiveStep();
        if (event.detail === previousIndex)
            return;
        const change = this.uaiStepChange.emit({ index: event.detail, previousIndex });
        if (!change.defaultPrevented)
            await this.setActiveStep(event.detail);
    }
    orientationChanged() {
        this.syncSteps();
    }
    sizeChanged() {
        this.syncSteps();
    }
    get steps() {
        return Array.from(this.el.children).filter((child) => isTag(child, 'uai-step'));
    }
    connectedCallback() {
        this.syncSteps();
    }
    componentDidLoad() {
        this.syncSteps();
    }
    /**
     * Sets the active step. Use for moving forward or back; pair with setCompletedStep; avoid indexes outside the steps, which are ignored.
     * @param index Zero-based index of the step.
     */
    async setActiveStep(index) {
        const step = this.steps[index];
        if (!step)
            return;
        await this.resetActiveSteps();
        step.active = true;
    }
    /**
     * Marks a step as completed. Use after the person finishes a stage; pair with setActiveStep; avoid indexes outside the steps, which are ignored.
     * @param index Zero-based index of the step.
     */
    async setCompletedStep(index) {
        const step = this.steps[index];
        if (step)
            step.completed = true;
    }
    /**
     * Index of the active step, or -1 when none is active. Use to decide the next step; pair with setActiveStep; avoid assuming a step is always active.
     */
    async getActiveStep() {
        return this.steps.findIndex((step) => step.active === true);
    }
    /** Clears the active state of every step. Use before restarting a flow; pair with resetCompletedSteps. */
    async resetActiveSteps() {
        this.steps.forEach((step) => (step.active = false));
    }
    /** Clears the completed state of every step. Use before restarting a flow; pair with resetActiveSteps. */
    async resetCompletedSteps() {
        this.steps.forEach((step) => (step.completed = false));
    }
    render() {
        return (h(Host, { key: '79e2caefc857ef1f798232a8873f9d7d79361581', role: "list" }, h("slot", { key: '18107ce575767a80ca68d0ac183ce1d55b3fdab6', onSlotchange: this.syncSteps })));
    }
    get el() { return getElement(this); }
    static get watchers() { return {
        "navigable": [{
                "navigableChanged": 0
            }],
        "orientation": [{
                "orientationChanged": 0
            }],
        "size": [{
                "sizeChanged": 0
            }]
    }; }
};
UaiStepper.style = uaiStepperCss();

export { UaiStepper as uai_stepper };
