import { Host, h } from "@stencil/core";
let instances = 0;
/**
 * Conversational multiline composer for AI chat modules (such as Blip Brain).
 * Unifies the editable textarea, leading actions slot, and adaptive send button inside a single radius/xl container.
 * Wrap the app in UaiThemeProvider.
 *
 * @slot actions-left - Leading controls inside the bottom bar (e.g. attach button, mode selector).
 * @part container - The unified composer box with border and focus ring.
 * @part textarea - The native multiline textarea element.
 * @part actions - The internal bottom action bar.
 * @part message - The helper or error message below the composer.
 */
export class UaiTextareaAi {
    constructor() {
        this.textareaId = `uai-textarea-ai-${++instances}`;
        this.focused = false;
        /** Optional visible label above the composer. When omitted in chat, provide ariaLabel. */
        this.label = '';
        /** Placeholder shown while empty. */
        this.placeholder = 'Converse com o Brain';
        /** Current text value. */
        this.value = '';
        /** Helper or privacy caption shown below the composer when danger is false. */
        this.helperMessage = '';
        /** Error message shown below the composer when danger is true. */
        this.errorMessage = '';
        /** Enables error styling and displays errorMessage. */
        this.danger = false;
        /** Disables the textarea and internal actions. */
        this.disabled = false;
        /** Number of initial visible rows. */
        this.rows = 2;
        /** Shows the trailing send icon button. */
        this.showSend = true;
        /** Accessible label for the send button. */
        this.sendLabel = 'Enviar mensagem';
        /** Accessible label for the textarea when label is omitted. */
        this.ariaLabel = 'Converse com o Brain';
        /** Test selector applied to the native textarea. */
        this.dataTest = null;
        this.handleInput = (event) => {
            const target = event.target;
            this.value = target.value;
            this.uaiInput.emit({ value: this.value });
        };
        this.handleKeyDown = (event) => {
            if (event.isComposing || event.keyCode === 229)
                return;
            if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                this.submit();
            }
        };
        this.submit = () => {
            if (!this.canSend)
                return;
            this.uaiSubmit.emit({ value: (this.value || '').trim() });
        };
    }
    /** Focuses the internal textarea. */
    async setFocus() {
        var _a;
        (_a = this.nativeTextarea) === null || _a === void 0 ? void 0 : _a.focus();
    }
    get canSend() {
        return !this.disabled && Boolean((this.value || '').trim().length > 0);
    }
    render() {
        const canSend = this.canSend;
        const message = this.danger ? this.errorMessage : this.helperMessage;
        const messageId = message ? `${this.textareaId}-msg` : undefined;
        return (h(Host, { key: '9c66aa9d9ef8235cc71599c9502150c5486714cd' }, h("div", { key: '267bbbab86af616a44a3e4696260b9af14b6eb27', class: {
                'textarea-ai': true,
                'textarea-ai--focused': this.focused,
                'textarea-ai--filled': canSend,
                'textarea-ai--error': this.danger,
                'textarea-ai--disabled': this.disabled,
            } }, this.label && (h("label", { key: '2d1f99cfeaf8743cbf49c0bf70e3f9f69b2416fe', class: "textarea-ai__label", htmlFor: this.textareaId }, this.label)), h("div", { key: '9f1883191241a89544dcda9e1f273229bd556b98', class: "textarea-ai__container", part: "container" }, h("textarea", { key: 'd34677cab8ef026159d80446fd97e0cfb2e2bb88', ref: (el) => (this.nativeTextarea = el), id: this.textareaId, part: "textarea", class: "textarea-ai__input", rows: this.rows, value: this.value, placeholder: this.placeholder, disabled: this.disabled, "aria-label": !this.label ? this.ariaLabel : undefined, "aria-invalid": this.danger ? 'true' : undefined, "aria-describedby": messageId, "data-test": this.dataTest, onInput: this.handleInput, onKeyDown: this.handleKeyDown, onFocus: () => (this.focused = true), onBlur: () => (this.focused = false) }), h("div", { key: 'ba35d3c1fbee787422c1cf9c6b0b2578381393d5', class: "textarea-ai__actions", part: "actions" }, h("div", { key: '74c857931033e07bb279729aa80b2502d80fc3e0', class: "textarea-ai__actions-left" }, h("slot", { key: '74dd91d7928987f628c131d1563bd82b2e601a89', name: "actions-left" })), this.showSend && (h("uai-icon-button", { key: '190a299aa1c79eb5989748053d2abf874a12d3d5', class: "textarea-ai__send", icon: "send", size: "short", variant: canSend ? 'solid' : 'outline', disabled: !canSend, "aria-label": this.sendLabel, onUaiClick: this.submit })))), message && (h("span", { key: '9b4d1e5b4fc62a6c5ed26e24851912f9da357376', id: messageId, part: "message", class: "textarea-ai__message" }, message)))));
    }
    static get is() { return "uai-textarea-ai"; }
    static get encapsulation() { return "shadow"; }
    static get delegatesFocus() { return true; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-textarea-ai.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-textarea-ai.css"]
        };
    }
    static get properties() {
        return {
            "label": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Optional visible label above the composer. When omitted in chat, provide ariaLabel."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "label",
                "defaultValue": "''"
            },
            "placeholder": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Placeholder shown while empty."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "placeholder",
                "defaultValue": "'Converse com o Brain'"
            },
            "value": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Current text value."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "value",
                "defaultValue": "''"
            },
            "helperMessage": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Helper or privacy caption shown below the composer when danger is false."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "helper-message",
                "defaultValue": "''"
            },
            "errorMessage": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Error message shown below the composer when danger is true."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "error-message",
                "defaultValue": "''"
            },
            "danger": {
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
                    "text": "Enables error styling and displays errorMessage."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "danger",
                "defaultValue": "false"
            },
            "disabled": {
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
                    "text": "Disables the textarea and internal actions."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "disabled",
                "defaultValue": "false"
            },
            "rows": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Number of initial visible rows."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "rows",
                "defaultValue": "2"
            },
            "showSend": {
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
                    "text": "Shows the trailing send icon button."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "show-send",
                "defaultValue": "true"
            },
            "sendLabel": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Accessible label for the send button."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "send-label",
                "defaultValue": "'Enviar mensagem'"
            },
            "ariaLabel": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Accessible label for the textarea when label is omitted."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "aria-label",
                "defaultValue": "'Converse com o Brain'"
            },
            "dataTest": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Test selector applied to the native textarea."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "data-test",
                "defaultValue": "null"
            }
        };
    }
    static get states() {
        return {
            "focused": {}
        };
    }
    static get events() {
        return [{
                "method": "uaiInput",
                "name": "uaiInput",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted on every input event with the latest value."
                },
                "complexType": {
                    "original": "{ value: string }",
                    "resolved": "{ value: string; }",
                    "references": {}
                }
            }, {
                "method": "uaiSubmit",
                "name": "uaiSubmit",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the user submits via Enter or the send button while value has non-whitespace text."
                },
                "complexType": {
                    "original": "{ value: string }",
                    "resolved": "{ value: string; }",
                    "references": {}
                }
            }];
    }
    static get methods() {
        return {
            "setFocus": {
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
                    "text": "Focuses the internal textarea.",
                    "tags": []
                }
            }
        };
    }
}
