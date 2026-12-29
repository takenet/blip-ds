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
        return (h(Host, { key: '212801ca4dcd73a235edf228648b01f59f9aa179' }, h("div", { key: '2b4fed83fe986ca0cfd049a0ffe2eb52de679b01', class: {
                'textarea-ai': true,
                'textarea-ai--focused': this.focused,
                'textarea-ai--filled': canSend,
                'textarea-ai--error': this.danger,
                'textarea-ai--disabled': this.disabled,
            } }, this.label && (h("label", { key: 'd99ba004fe896b6e8161f82be06114b5987d618d', class: "textarea-ai__label", htmlFor: this.textareaId }, this.label)), h("div", { key: 'da0e560a1011549e5a580a141b9364bf8962f963', class: "textarea-ai__container", part: "container" }, h("textarea", { key: '1b5fe0d61a8ed3b40e7800be80f48b2ded3a2036', ref: (el) => (this.nativeTextarea = el), id: this.textareaId, part: "textarea", class: "textarea-ai__input", rows: this.rows, value: this.value, placeholder: this.placeholder, disabled: this.disabled, "aria-label": !this.label ? this.ariaLabel : undefined, "aria-invalid": this.danger ? 'true' : undefined, "aria-describedby": messageId, "data-test": this.dataTest, onInput: this.handleInput, onKeyDown: this.handleKeyDown, onFocus: () => (this.focused = true), onBlur: () => (this.focused = false) }), h("div", { key: 'ae6e0985d8f280d66a62b62793bd965c2deaa913', class: "textarea-ai__actions", part: "actions" }, h("div", { key: '47c5e2f8dc21edd5ff1bca526dd9883d4ed4f3ad', class: "textarea-ai__actions-left" }, h("slot", { key: '566d83a0161fea773d4f40225a0da3b192e983a8', name: "actions-left" })), this.showSend && (h("uai-icon-button", { key: 'dbbf59d45818fac8ac978513bb084a97e42ca548', class: "textarea-ai__send", icon: "send", size: "short", variant: canSend ? 'solid' : 'outline', disabled: !canSend, "aria-label": this.sendLabel, onUaiClick: this.submit })))), message && (h("span", { key: '1d22c2ebfc2e788c44ef17b6c42b7b06ff4e094d', id: messageId, part: "message", class: "textarea-ai__message" }, message)))));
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
