import { Host, h } from "@stencil/core";
import { isTag } from "../../utils/tag-name";
/**
 * Sequential steps of a process. Use for flows with ordered stages; pair with UaiStep; avoid it for free navigation between views (use uai-tab-group).
 * The stepper numbers the steps, marks the last one and sets their orientation and size.
 *
 * @slot - UaiStep items, in order.
 */
export class UaiStepper {
    constructor() {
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
        return (h(Host, { key: '7ad57ed5467eb122ab8d83b750382c3e6caa039e', role: "list" }, h("slot", { key: '6aacc95f69fc13e1f301f84910038608d3e5cbbd', onSlotchange: this.syncSteps })));
    }
    static get is() { return "uai-stepper"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-stepper.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-stepper.css"]
        };
    }
    static get properties() {
        return {
            "orientation": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "'horizontal' | 'vertical'",
                    "resolved": "\"horizontal\" | \"vertical\"",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Layout of the steps: a row with a state bar under each step, or a column with connectors. Use vertical for long labels or narrow areas; avoid unsupported values."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "orientation",
                "defaultValue": "'horizontal'"
            },
            "size": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiStepperSize",
                    "resolved": "\"short\" | \"standard\"",
                    "references": {
                        "UaiStepperSize": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-stepper/uai-stepper.tsx",
                            "id": "src/components/uai-stepper/uai-stepper.tsx::UaiStepperSize"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Density of the steps: standard shows title and description, while short omits descriptions and draws inline horizontal connectors. Use short for compact headers; pair with orientation; avoid mixing sizes in the same flow."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "size",
                "defaultValue": "'standard'"
            },
            "navigable": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Lets the person click any enabled step, completed or not, to go back or jump. Use for flows where earlier answers can be reviewed; pair with disabled on unreachable steps; avoid it when order is mandatory."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "navigable",
                "defaultValue": "false"
            }
        };
    }
    static get events() {
        return [{
                "method": "uaiStepChange",
                "name": "uaiStepChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Fires when the person selects a step other than the active one. detail: the new index and the previous one (-1 if none).\nCancelable: call preventDefault to veto the change, e.g. while the current step is invalid. Otherwise the stepper activates the step.\nCompleted steps keep their state, so going back never loses progress; keep the panels' data in your own state."
                },
                "complexType": {
                    "original": "{ index: number; previousIndex: number }",
                    "resolved": "{ index: number; previousIndex: number; }",
                    "references": {}
                }
            }];
    }
    static get methods() {
        return {
            "setActiveStep": {
                "complexType": {
                    "signature": "(index: number) => Promise<void>",
                    "parameters": [{
                            "name": "index",
                            "type": "number",
                            "docs": "Zero-based index of the step."
                        }],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Sets the active step. Use for moving forward or back; pair with setCompletedStep; avoid indexes outside the steps, which are ignored.",
                    "tags": [{
                            "name": "param",
                            "text": "index Zero-based index of the step."
                        }]
                }
            },
            "setCompletedStep": {
                "complexType": {
                    "signature": "(index: number) => Promise<void>",
                    "parameters": [{
                            "name": "index",
                            "type": "number",
                            "docs": "Zero-based index of the step."
                        }],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Marks a step as completed. Use after the person finishes a stage; pair with setActiveStep; avoid indexes outside the steps, which are ignored.",
                    "tags": [{
                            "name": "param",
                            "text": "index Zero-based index of the step."
                        }]
                }
            },
            "getActiveStep": {
                "complexType": {
                    "signature": "() => Promise<number>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<number>"
                },
                "docs": {
                    "text": "Index of the active step, or -1 when none is active. Use to decide the next step; pair with setActiveStep; avoid assuming a step is always active.",
                    "tags": []
                }
            },
            "resetActiveSteps": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Clears the active state of every step. Use before restarting a flow; pair with resetCompletedSteps.",
                    "tags": []
                }
            },
            "resetCompletedSteps": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Clears the completed state of every step. Use before restarting a flow; pair with resetActiveSteps.",
                    "tags": []
                }
            }
        };
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "navigable",
                "methodName": "navigableChanged"
            }, {
                "propName": "orientation",
                "methodName": "orientationChanged"
            }, {
                "propName": "size",
                "methodName": "sizeChanged"
            }];
    }
    static get listeners() {
        return [{
                "name": "uaiStepSelect",
                "method": "stepSelected",
                "target": undefined,
                "capture": false,
                "passive": false
            }];
    }
}
