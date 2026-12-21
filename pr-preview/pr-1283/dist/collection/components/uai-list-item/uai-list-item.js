import { Host, h } from "@stencil/core";
/** Chips longer than this are cut with "..." and show the full text in a tooltip, as in bds-list-item. */
const CHIP_LIMIT = 30;
const CONTROL_TYPES = ['checkbox', 'radio', 'switch'];
const parseList = (value, current) => {
    if (!value)
        return [];
    if (typeof value !== 'string')
        return value;
    // Keep the current list if AngularJS has not interpolated the attribute yet; the watcher reloads it.
    try {
        return JSON.parse(value);
    }
    catch (_a) {
        return current;
    }
};
/**
 * One row of a uai-list: text with optional avatar or icon, chips, action buttons and a checkbox, radio or
 * switch. Use inside uai-list; pair with typeList for selection; avoid nesting other interactive rows.
 *
 * Interactive rows (clickable or with a control) are focusable and expose the checkbox, radio, switch or button
 * role; Enter and Space do the same as a click, so a click handler on the row also runs from the keyboard. On a
 * clickable row the button is a layer over the row, so the action buttons and the action-area slot stay outside it.
 *
 * Text and secondaryText stay on one line and end with an ellipsis when they do not fit; the full text stays in
 * the DOM for screen readers and in the title attribute for a native tooltip.
 *
 * @slot - Content placed before the text, after the avatar or icon. Takes no space when empty.
 * @slot content-area - Content placed next to the chips; it grows to fill the row.
 * @slot action-area - Content placed with the action buttons on the right. Hidden when typeList is a control.
 * @part item - The row container.
 * @part text - The main text (a uai-typo).
 * @part secondary-text - The supporting text below the main text (a uai-typo).
 */
export class UaiListItem {
    constructor() {
        this.internalChips = [];
        this.internalActionsButtons = [];
        this.hasDefaultSlot = false;
        /** Selected state of the control. Use with typeList checkbox, radio or switch; pair with uaiChecked. Avoid it on default rows, where it has no visual. */
        this.checked = false;
        /** Control of the row: checkbox and radio on the left, switch on the right; default or null has none. Use the same value in every row of a list; pair with uai-list typeList. Avoid mixing controls in one list. */
        this.typeList = null;
        /** Name shown as avatar initials. Use for people or entities; pair with avatarThumbnail. Avoid it together with icon: the avatar wins. */
        this.avatarName = null;
        /** Avatar photo URL. Use for people; pair with avatarName as fallback. Avoid decorative images. */
        this.avatarThumbnail = null;
        /** UAI icon name shown before the text; solid when active. Use to identify the row type; pair with text. Avoid it with an avatar, which takes priority. */
        this.icon = null;
        /** Row identifier sent in the events. Use a unique value per list; pair with uai-list value for radios. Avoid duplicates. */
        this.value = null;
        /** Main text of the row. Use a short label; pair with secondaryText for details. Avoid long paragraphs. */
        this.text = null;
        /** Supporting text below the main text. Use for details; pair with text. Avoid repeating the main text. */
        this.secondaryText = null;
        /**
         * Chips shown after the text, as a JSON string or an array: chips='["chip1", "chip2"]'. Use for short tags;
         * pair with text. Avoid long labels: they are cut with a tooltip.
         */
        this.chips = [];
        /**
         * UAI icon names of the action buttons on the right, as a JSON string or an array:
         * actions-buttons='["copy", "settings-general", "more-options-horizontal"]'. Use with typeList null or default;
         * pair with uaiClickActionButtom. Avoid them with controls: they are not shown.
         */
        this.actionsButtons = [];
        /** Shows the hover and pressed states and makes the row a button: focusable, and Enter and Space fire a click on it. Use when the row does something on click; pair with a click handler. Controls are always clickable. */
        this.clickable = false;
        /** Highlights the row as the current one: selected overlay, solid icon and bold text. Use for the current item; pair with navigation. Avoid it to mean checked. */
        this.active = false;
        /** Rounds the row corners with radius/md. Use for rows that float on a surface; pair with spacing between rows. Avoid it in full-bleed lists. */
        this.borderRadius = false;
        /** Row padding: tall, standard or short. Use standard by default; pair with the density of the screen. Avoid mixing sizes in one list. */
        this.size = 'standard';
        /** Test selector on the row. Use for automation; pair with semantic queries. Avoid styling by it. */
        this.dataTest = null;
        // SOLFAC-126: an empty default slot is hidden, so it does not add the row gap before the text.
        this.updateDefaultSlot = () => {
            this.hasDefaultSlot = Array.from(this.hostElement.childNodes).some((node) => node.nodeType === Node.ELEMENT_NODE
                ? !node.hasAttribute('slot')
                : node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== '');
        };
        // SOLFAC-117 (b, bug 3): a click on an action button does not toggle checked.
        this.onClick = (event) => {
            const fromActionButton = event
                .composedPath()
                .some((node) => { var _a; return (_a = node.classList) === null || _a === void 0 ? void 0 : _a.contains('action-button'); });
            if (!fromActionButton)
                this.toggle();
        };
        // SOLFAC-117 (a): Enter and Space fire a real click on focusable rows, so the click handlers of the consumer run
        // from the keyboard too, and the row reacts exactly as it does to the mouse.
        this.onKeyDown = (event) => {
            if (event.composedPath()[0] !== this.focusElement)
                return;
            if (event.key !== 'Enter' && event.key !== ' ')
                return;
            event.preventDefault();
            if (!event.repeat)
                this.focusElement.click();
        };
        this.clickActionButtons = (icon, event) => {
            const detail = { value: this.value, icon, elementButton: event.composedPath()[0] };
            this.uaiClickActionButtom.emit(detail);
            // SOLFAC-117 (c): corrected spelling, emitted with the same detail.
            this.uaiClickActionButton.emit(detail);
        };
        // Inner controls are visual only: the row owns focus, role and state, so their own change events stay inside.
        this.stopControlEvent = (event) => event.stopPropagation();
    }
    componentWillLoad() {
        this.hasActionAreaSlot = !!this.hostElement.querySelector('[slot="action-area"]');
        this.hasContentAreaSlot = !!this.hostElement.querySelector('[slot="content-area"]');
        this.updateDefaultSlot();
        this.chipsChanged();
        this.actionsButtonsChanged();
    }
    chipsChanged() {
        this.internalChips = parseList(this.chips, this.internalChips);
    }
    actionsButtonsChanged() {
        this.internalActionsButtons = parseList(this.actionsButtons, this.internalActionsButtons);
    }
    get isControl() {
        return CONTROL_TYPES.includes(this.typeList);
    }
    // SOLFAC-117 (b, bug 4): uaiChecked is emitted only for user interaction, never for changes made by code.
    toggle() {
        const next = this.typeList == 'radio' ? true : !this.checked;
        if (next === this.checked)
            return;
        this.checked = next;
        this.uaiChecked.emit({
            value: this.value,
            text: this.text,
            secondaryText: this.secondaryText,
            typeList: this.typeList,
            checked: next,
        });
    }
    renderChips() {
        return this.internalChips.map((chip, index) => {
            const id = index.toString();
            if (chip.length <= CHIP_LIMIT) {
                return (h("span", { class: "chip", id: id, key: id }, chip));
            }
            return (h("uai-tooltip", { key: id, position: "top-center", "tooltip-text": chip }, h("span", { class: "chip", id: id }, `${chip.slice(0, CHIP_LIMIT)} ...`)));
        });
    }
    renderActionsButtons() {
        return this.internalActionsButtons.map((button, index) => (h("uai-button", { key: index.toString(), class: "action-button", variant: "outline", color: "content", size: "short", icon: button, "aria-label": button, onClick: (event) => this.clickActionButtons(button, event) })));
    }
    renderControl() {
        const label = this.text || this.value || this.typeList;
        return (h("span", { class: `control control--${this.typeList}`, "aria-hidden": "true", inert: true }, this.typeList == 'radio' && h("uai-radio", { value: this.value, checked: this.checked, "aria-label": label, onUaiChange: this.stopControlEvent }), this.typeList == 'checkbox' && h("uai-checkbox", { checked: this.checked, "aria-label": label, onUaiChange: this.stopControlEvent }), this.typeList == 'switch' && h("uai-switch", { checked: this.checked, "aria-label": label, onUaiChange: this.stopControlEvent })));
    }
    role() {
        if (this.isControl)
            return this.typeList;
        return this.clickable ? 'button' : null;
    }
    focusAttributes(interactive) {
        return {
            role: this.role(),
            'aria-checked': this.isControl ? String(!!this.checked) : null,
            'aria-labelledby': this.text ? 'list-item-text' : null,
            'aria-describedby': this.secondaryText ? 'list-item-secondary-text' : null,
            tabindex: interactive ? '0' : null,
        };
    }
    render() {
        const interactive = this.clickable || this.isControl;
        // A clickable row without a control is a button with action buttons beside it: the button is a layer over the
        // row, not the row, so the action buttons are not nested in it (axe: nested-interactive).
        const hitLayer = interactive && !this.isControl;
        const hasLeftInput = this.typeList == 'checkbox' || this.typeList == 'radio';
        const hasAvatar = this.avatarName || this.avatarThumbnail;
        const size = ['tall', 'standard', 'short'].includes(this.size) ? this.size : 'standard';
        // SOLFAC-117 (b, bug 5): the text grows when there are no chips and no content or action slots.
        const textGrows = !this.hasActionAreaSlot && !this.hasContentAreaSlot && this.internalChips.length === 0;
        // SOLFAC-126: short rows use the compact title (body/base medium); tall and standard keep body/lg.
        const compact = size === 'short';
        const titleWeight = this.active ? 'bold' : compact ? 'medium' : 'regular';
        return (h(Host, { key: '8379bd56d2ca493b6393005b394a4b239d9e1941' }, h("div", Object.assign({ key: '7d40d40dd4aa2f77ddffaa3cf23cee1827c02995', ref: (element) => {
                if (!hitLayer)
                    this.focusElement = element;
            }, part: "item", class: {
                'list-item': true,
                'list-item--clickable': interactive,
                'list-item--focusable': interactive && !hitLayer,
                'list-item--active': this.active,
                'list-item--border-radius': this.borderRadius,
                [`list-item--${size}`]: true,
            } }, (hitLayer ? {} : this.focusAttributes(interactive)), { "data-test": this.dataTest, onClick: this.onClick, onKeyDown: interactive && !hitLayer ? this.onKeyDown : null }), hitLayer && (h("div", Object.assign({ key: '7a3fee6096369187403e998b22fa669757cd4f2a', ref: (element) => (this.focusElement = element), class: "list-item__hit" }, this.focusAttributes(true), { onKeyDown: this.onKeyDown }))), hasLeftInput && this.renderControl(), hasAvatar ? (h("uai-avatar", { class: "avatar-item", name: this.avatarName, thumbnail: this.avatarThumbnail, size: "extra-small" })) : (this.icon && (h("uai-icon", { class: "icon-item", size: "medium", name: this.icon, theme: this.active ? 'solid' : 'outline' }))), h("div", { key: '418766ec62d12162b3329e57120cdc9673f466ee', class: { 'content-slot': true, 'content-slot--empty': !this.hasDefaultSlot } }, h("slot", { key: '0b44caf8fed3b9ac6c75627f75b2d7a3f171b928', onSlotchange: this.updateDefaultSlot })), (this.text || this.secondaryText) && (h("div", { key: '52fe9540968c4cf906dc23db1966c1dfee17dea2', class: { 'content-item': true, 'grow-up': textGrows } }, this.text && (h("uai-typo", { key: 'e287e2c3a3d1955cb9e429e2eed97bac3cac4f0d', id: "list-item-text", class: "title-item", part: "text", variant: compact ? 'body-base' : 'body-lg', tag: "span", margin: false, bold: titleWeight, noWrap: true, title: this.text }, this.text)), this.secondaryText && (h("uai-typo", { key: '6ee45d942285b52b6155fa884ffb4c71c72072da', id: "list-item-secondary-text", class: "subtitle-item", part: "secondary-text", variant: "caption", tag: "span", margin: false, noWrap: true, title: this.secondaryText }, this.secondaryText)))), h("div", { key: 'c4de62f9033de17eee1625ad46964f51523bce17', class: "content-area grow-up" }, this.internalChips.length > 0 && h("div", { key: '8e1ed537b72207a5c898a49049d882b04e7fc789', class: "internal-chips" }, this.renderChips()), h("slot", { key: '00c05f8cc7aea881c1d47755da2df84d1e934733', name: "content-area" })), (!this.typeList || this.typeList == 'default') && (h("div", { key: 'a51b42f72e0b61dfa35623cbbb4b9eb6ed0e504f', class: "action-area" }, this.internalActionsButtons.length > 0 && (h("div", { key: '5a0d18a0d736ebcc4a5ed51f770e81934da9e1d4', class: "internal-actions-buttons" }, this.renderActionsButtons())), h("slot", { key: '73953bb11d139dd5a42a3b1a5f63e38478e3f31b', name: "action-area" }))), this.typeList == 'switch' && this.renderControl())));
    }
    static get is() { return "uai-list-item"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-list-item.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-list-item.css"]
        };
    }
    static get properties() {
        return {
            "checked": {
                "type": "boolean",
                "mutable": true,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Selected state of the control. Use with typeList checkbox, radio or switch; pair with uaiChecked. Avoid it on default rows, where it has no visual."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "checked",
                "defaultValue": "false"
            },
            "typeList": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiListTypeList",
                    "resolved": "\"checkbox\" | \"default\" | \"radio\" | \"switch\"",
                    "references": {
                        "UaiListTypeList": {
                            "location": "import",
                            "path": "../uai-list/uai-list-interface",
                            "id": "src/components/uai-list/uai-list-interface.ts::UaiListTypeList",
                            "referenceLocation": "UaiListTypeList"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Control of the row: checkbox and radio on the left, switch on the right; default or null has none. Use the same value in every row of a list; pair with uai-list typeList. Avoid mixing controls in one list."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "type-list",
                "defaultValue": "null"
            },
            "avatarName": {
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
                    "text": "Name shown as avatar initials. Use for people or entities; pair with avatarThumbnail. Avoid it together with icon: the avatar wins."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "avatar-name",
                "defaultValue": "null"
            },
            "avatarThumbnail": {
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
                    "text": "Avatar photo URL. Use for people; pair with avatarName as fallback. Avoid decorative images."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "avatar-thumbnail",
                "defaultValue": "null"
            },
            "icon": {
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
                    "text": "UAI icon name shown before the text; solid when active. Use to identify the row type; pair with text. Avoid it with an avatar, which takes priority."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "icon",
                "defaultValue": "null"
            },
            "value": {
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
                    "text": "Row identifier sent in the events. Use a unique value per list; pair with uai-list value for radios. Avoid duplicates."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "value",
                "defaultValue": "null"
            },
            "text": {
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
                    "text": "Main text of the row. Use a short label; pair with secondaryText for details. Avoid long paragraphs."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "text",
                "defaultValue": "null"
            },
            "secondaryText": {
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
                    "text": "Supporting text below the main text. Use for details; pair with text. Avoid repeating the main text."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "secondary-text",
                "defaultValue": "null"
            },
            "chips": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "string | string[]",
                    "resolved": "string | string[]",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Chips shown after the text, as a JSON string or an array: chips='[\"chip1\", \"chip2\"]'. Use for short tags;\npair with text. Avoid long labels: they are cut with a tooltip."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "chips",
                "defaultValue": "[]"
            },
            "actionsButtons": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "string | string[]",
                    "resolved": "string | string[]",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "UAI icon names of the action buttons on the right, as a JSON string or an array:\nactions-buttons='[\"copy\", \"settings-general\", \"more-options-horizontal\"]'. Use with typeList null or default;\npair with uaiClickActionButtom. Avoid them with controls: they are not shown."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "actions-buttons",
                "defaultValue": "[]"
            },
            "clickable": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Shows the hover and pressed states and makes the row a button: focusable, and Enter and Space fire a click on it. Use when the row does something on click; pair with a click handler. Controls are always clickable."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "clickable",
                "defaultValue": "false"
            },
            "active": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Highlights the row as the current one: selected overlay, solid icon and bold text. Use for the current item; pair with navigation. Avoid it to mean checked."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "active",
                "defaultValue": "false"
            },
            "borderRadius": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Rounds the row corners with radius/md. Use for rows that float on a surface; pair with spacing between rows. Avoid it in full-bleed lists."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "border-radius",
                "defaultValue": "false"
            },
            "size": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiListItemSize",
                    "resolved": "\"short\" | \"standard\" | \"tall\"",
                    "references": {
                        "UaiListItemSize": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-list-item/uai-list-item.tsx",
                            "id": "src/components/uai-list-item/uai-list-item.tsx::UaiListItemSize"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Row padding: tall, standard or short. Use standard by default; pair with the density of the screen. Avoid mixing sizes in one list."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "size",
                "defaultValue": "'standard'"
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
                    "text": "Test selector on the row. Use for automation; pair with semantic queries. Avoid styling by it."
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
            "internalChips": {},
            "internalActionsButtons": {},
            "hasDefaultSlot": {}
        };
    }
    static get events() {
        return [{
                "method": "uaiChecked",
                "name": "uaiChecked",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Checked state changed by a click, Enter or Space. Use detail.checked; pair with checked. Not emitted for changes made by code."
                },
                "complexType": {
                    "original": "UaiListItemCheckedDetail",
                    "resolved": "UaiListItemCheckedDetail",
                    "references": {
                        "UaiListItemCheckedDetail": {
                            "location": "import",
                            "path": "../uai-list/uai-list-interface",
                            "id": "src/components/uai-list/uai-list-interface.ts::UaiListItemCheckedDetail",
                            "referenceLocation": "UaiListItemCheckedDetail"
                        }
                    }
                }
            }, {
                "method": "uaiClickActionButtom",
                "name": "uaiClickActionButtom",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Click on an action button; name kept from bdsClickActionButtom. Use detail.icon to know the button; pair with actionsButtons. Avoid toggling checked in it."
                },
                "complexType": {
                    "original": "UaiListActionButtonDetail",
                    "resolved": "UaiListActionButtonDetail",
                    "references": {
                        "UaiListActionButtonDetail": {
                            "location": "import",
                            "path": "../uai-list/uai-list-interface",
                            "id": "src/components/uai-list/uai-list-interface.ts::UaiListActionButtonDetail",
                            "referenceLocation": "UaiListActionButtonDetail"
                        }
                    }
                }
            }, {
                "method": "uaiClickActionButton",
                "name": "uaiClickActionButton",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Same as uaiClickActionButtom, with the corrected spelling; both are emitted with the same detail. Use in new code; pair with actionsButtons. Avoid listening to both."
                },
                "complexType": {
                    "original": "UaiListActionButtonDetail",
                    "resolved": "UaiListActionButtonDetail",
                    "references": {
                        "UaiListActionButtonDetail": {
                            "location": "import",
                            "path": "../uai-list/uai-list-interface",
                            "id": "src/components/uai-list/uai-list-interface.ts::UaiListActionButtonDetail",
                            "referenceLocation": "UaiListActionButtonDetail"
                        }
                    }
                }
            }];
    }
    static get elementRef() { return "hostElement"; }
    static get watchers() {
        return [{
                "propName": "chips",
                "methodName": "chipsChanged"
            }, {
                "propName": "actionsButtons",
                "methodName": "actionsButtonsChanged"
            }];
    }
}
