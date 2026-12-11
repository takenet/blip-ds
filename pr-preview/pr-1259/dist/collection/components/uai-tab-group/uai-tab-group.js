import { Host, h } from "@stencil/core";
import { UAI_TAB_ITEM_PROPS } from "../uai-tab-item/uai-tab-item-interface";
import { isUaiIcon } from "../../globals/uai-icons";
import { warnLegacyValue, warnOnce } from "../../utils/deprecation";
import { isTag } from "../../utils/tag-name";
const LABELS = {
    pt_BR: { previous: 'Abas anteriores', next: 'Próximas abas' },
    en_US: { previous: 'Previous tabs', next: 'Next tabs' },
    es_ES: { previous: 'Pestañas anteriores', next: 'Pestañas siguientes' },
};
let nextGroupId = 0;
let nextPanelId = 0;
const supported = (prop, value, allowed, fallback) => {
    if (allowed.some((option) => option === value))
        return value;
    warnLegacyValue('uai-tab-group', prop, value, fallback);
    return fallback;
};
/**
 * Floating tabs with manual keyboard activation. Use for alternate views of related content;
 * pair with UaiTabItem; avoid using tabs as links to unrelated pages.
 *
 * @slot - UaiTabItem panels. Use for related views; pair with item labels; avoid mixing the deprecated bds-tabs API.
 */
export class UaiTabGroup {
    constructor() {
        this.items = [];
        this.canScrollPrev = false;
        this.canScrollNext = false;
        this.groupId = `uai-tab-group-${nextGroupId++}`;
        this.indicatorInitialized = false;
        this.synchronizing = false;
        this.loaded = false;
        this.revealPending = false;
        this.focusPending = false;
        /** Enables scrolling of panel content. Use for constrained containers; pair with container height; avoid nested scrolling without need. */
        this.contentScrollable = true;
        /** Header alignment: left, center or right. Use to fit the surrounding layout; pair with floating tabs; avoid unsupported values. */
        this.align = 'center';
        /** Previous scroll button data-test. Use for automation; pair with dtButtonNext; avoid using it as an accessible label. */
        this.dtButtonPrev = null;
        /** Next scroll button data-test. Use for automation; pair with dtButtonPrev; avoid using it as an accessible label. */
        this.dtButtonNext = null;
        /** Accessible tablist name. Use for distinguishing groups; pair with item labels; avoid unnamed groups when several are present. */
        this.ariaLabel = null;
        /** Accessible tablist name references. Use for an existing heading; pair with that heading's ID; avoid broken references. */
        this.ariaLabelledBy = null;
        /** Scroll control language, pt_BR, en_US or es_ES. Use for built-in labels; pair with translated item labels; avoid translating consumer content implicitly. */
        this.language = 'pt_BR';
        this.updateOverflow = () => {
            if (!this.viewport)
                return;
            const canScrollPrev = this.viewport.scrollLeft > 0;
            const canScrollNext = Math.ceil(this.viewport.scrollLeft + this.viewport.clientWidth) < this.viewport.scrollWidth;
            // Each arrow only renders while its side overflows; keep keyboard focus when the focused one goes away.
            const active = document.activeElement;
            if (!canScrollPrev && canScrollNext && active && active === this.prevButton)
                this.arrowFocusPending = 'next';
            if (!canScrollNext && canScrollPrev && active && active === this.nextButton)
                this.arrowFocusPending = 'prev';
            this.canScrollPrev = canScrollPrev;
            this.canScrollNext = canScrollNext;
        };
        this.updateIndicator = () => {
            if (!this.indicator || !this.track)
                return;
            const selected = this.track.querySelector('[role="tab"][aria-selected="true"]');
            if (!selected) {
                this.indicator.hidden = true;
                this.indicator.removeAttribute('data-initialized');
                this.indicatorInitialized = false;
                return;
            }
            this.indicator.hidden = false;
            this.indicator.style.setProperty('--tab-x', `${selected.offsetLeft}px`);
            this.indicator.style.setProperty('--tab-width', `${selected.offsetWidth}px`);
            this.indicator.style.setProperty('--tab-height', `${selected.offsetHeight}px`);
            if (!this.indicatorInitialized) {
                void this.indicator.offsetWidth;
                this.indicator.setAttribute('data-initialized', 'true');
                this.indicatorInitialized = true;
            }
        };
        this.handleResize = () => {
            this.updateOverflow();
            this.updateIndicator();
        };
    }
    alignmentChanged() {
        this.updateOverflow();
    }
    itemUpdated(event) {
        if (!this.isOwnItem(event.target) || !this.loaded || this.synchronizing)
            return;
        this.syncItems(event.detail.prop === 'open' && event.target.open ? event.target : undefined);
    }
    connectedCallback() {
        if (this.loaded)
            this.connectObservers();
    }
    componentDidLoad() {
        this.loaded = true;
        this.syncItems();
        this.connectObservers();
    }
    componentDidRender() {
        if (!this.loaded)
            return;
        this.updateOverflow();
        this.updateIndicator();
        if (this.focusPending) {
            this.focusPending = false;
            this.focusTab(this.focusedItem);
        }
        if (this.revealPending) {
            this.revealPending = false;
            this.revealFocusedTab();
        }
        if (this.arrowFocusPending) {
            const target = this.arrowFocusPending === 'prev' ? this.prevButton : this.nextButton;
            this.arrowFocusPending = undefined;
            void (target === null || target === void 0 ? void 0 : target.setFocus());
        }
    }
    disconnectedCallback() {
        var _a, _b;
        (_a = this.observer) === null || _a === void 0 ? void 0 : _a.disconnect();
        (_b = this.resizeObserver) === null || _b === void 0 ? void 0 : _b.disconnect();
        window.removeEventListener('resize', this.handleResize);
    }
    isOwnItem(target) {
        return target instanceof HTMLElement && isTag(target, 'uai-tab-item') && target.closest('uai-tab-group') === this.el;
    }
    connectObservers() {
        var _a, _b;
        (_a = this.observer) === null || _a === void 0 ? void 0 : _a.disconnect();
        if (typeof MutationObserver === 'function') {
            this.observer = new MutationObserver((records) => {
                if (records.some((record) => record.type === 'childList' &&
                    [...Array.from(record.addedNodes), ...Array.from(record.removedNodes)].some((node) => node instanceof HTMLElement && (isTag(node, 'uai-tab-item') || !!node.querySelector('uai-tab-item')))))
                    this.syncItems();
            });
            this.observer.observe(this.el, { childList: true, subtree: true });
        }
        (_b = this.resizeObserver) === null || _b === void 0 ? void 0 : _b.disconnect();
        if (typeof ResizeObserver === 'function') {
            this.resizeObserver = new ResizeObserver(this.handleResize);
            if (this.viewport)
                this.resizeObserver.observe(this.viewport);
            if (this.track)
                this.resizeObserver.observe(this.track);
        }
        window.addEventListener('resize', this.handleResize);
        this.syncItems();
        this.handleResize();
    }
    snapshot(element) {
        return {
            element, numberElement: element.numberElement, label: element.label, icon: element.icon,
            iconPosition: element.iconPosition, iconTheme: element.iconTheme, badge: element.badge,
            badgeShape: element.badgeShape, badgeColor: element.badgeColor, badgeIcon: element.badgeIcon,
            badgeAnimation: element.badgeAnimation, badgePosition: element.badgePosition, badgeNumber: element.badgeNumber,
            disable: element.disable, error: element.error, headerStyle: element.headerStyle,
            contentStyle: element.contentStyle, open: element.open, dataTest: element.dataTest,
            ariaLabel: element.ariaLabel, iconOnly: element.iconOnly,
        };
    }
    syncItems(preferred) {
        var _a, _b;
        if (this.synchronizing)
            return;
        this.synchronizing = true;
        const elements = Array.from(this.el.querySelectorAll('uai-tab-item')).filter((item) => this.isOwnItem(item));
        const selected = preferred && elements.includes(preferred) && !preferred.disable ? preferred :
            elements.find((item) => item.open && !item.disable) || elements.find((item) => !item.disable);
        if (selected !== ((_a = this.items.find((item) => item.open)) === null || _a === void 0 ? void 0 : _a.element))
            this.revealPending = true;
        const hadFocus = this.el.contains(document.activeElement) &&
            ((_b = document.activeElement) === null || _b === void 0 ? void 0 : _b.getAttribute('role')) === 'tab';
        const oldFocus = this.focusedItem;
        if (!this.focusedItem || !elements.includes(this.focusedItem) || this.focusedItem.disable) {
            this.focusedItem = selected;
        }
        elements.forEach((element, index) => {
            if (element.numberElement !== index)
                element.numberElement = index;
            if (element.open !== (element === selected))
                element.open = element === selected;
            if (!element.id)
                element.id = `uai-tab-panel-${nextPanelId++}`;
            element.setAttribute('role', 'tabpanel');
            element.setAttribute('aria-labelledby', this.tabId(index));
            element.setAttribute('tabindex', '0');
            element.hidden = !element.open || element.disable;
        });
        const items = elements.map((element) => this.snapshot(element));
        if (items.length !== this.items.length || items.some((item, index) => { var _a; return item.element !== ((_a = this.items[index]) === null || _a === void 0 ? void 0 : _a.element) || UAI_TAB_ITEM_PROPS.some((prop) => item[prop] !== this.items[index][prop]); }))
            this.items = items;
        this.synchronizing = false;
        if (hadFocus && oldFocus !== this.focusedItem)
            this.focusPending = true;
    }
    tabId(index) {
        return `${this.groupId}-tab-${index}`;
    }
    activate(item) {
        if (item.element.disable) {
            this.uaiTabDisabled.emit(item.element);
            this.focusTab(this.focusedItem);
            return;
        }
        this.focusedItem = item.element;
        this.syncItems(item.element);
        this.uaiTabChange.emit(item.element);
    }
    focusTab(element) {
        var _a;
        if (!element)
            return;
        this.focusedItem = element;
        const index = this.items.findIndex((item) => item.element === element);
        (_a = this.el.querySelector(`#${this.tabId(index)}`)) === null || _a === void 0 ? void 0 : _a.focus();
        this.revealFocusedTab();
    }
    handleKeyDown(event, item) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            this.activate(item);
            return;
        }
        const enabled = this.items.filter((tab) => !tab.disable);
        if (!enabled.length)
            return;
        const index = enabled.findIndex((tab) => tab.element === item.element);
        let target;
        switch (event.key) {
            case 'ArrowRight':
                target = enabled[(index + 1) % enabled.length];
                break;
            case 'ArrowLeft':
                target = enabled[(index - 1 + enabled.length) % enabled.length];
                break;
            case 'Home':
                target = enabled[0];
                break;
            case 'End':
                target = enabled[enabled.length - 1];
                break;
            default: return;
        }
        event.preventDefault();
        this.focusTab(target.element);
    }
    scroll(direction) {
        var _a;
        if (!this.viewport)
            return;
        const reduce = (_a = window.matchMedia) === null || _a === void 0 ? void 0 : _a.call(window, '(prefers-reduced-motion: reduce)').matches;
        this.viewport.scrollBy({ left: direction * this.viewport.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
    }
    revealFocusedTab() {
        if (!this.viewport || !this.focusedItem)
            return;
        const index = this.items.findIndex((item) => item.element === this.focusedItem);
        const tab = this.el.querySelector(`#${this.tabId(index)}`);
        if (!tab)
            return;
        const view = this.viewport.getBoundingClientRect();
        const rect = tab.getBoundingClientRect();
        const style = getComputedStyle(this.viewport);
        const left = view.left + parseFloat(style.paddingLeft);
        const right = view.right - parseFloat(style.paddingRight);
        if (rect.left < left)
            this.viewport.scrollLeft -= left - rect.left;
        else if (rect.right > right)
            this.viewport.scrollLeft += rect.right - right;
    }
    styles(value) {
        const style = document.createElement('div').style;
        style.cssText = value || '';
        const result = {};
        for (let index = 0; index < style.length; index++) {
            const property = style.item(index);
            result[property] = style.getPropertyValue(property);
        }
        return result;
    }
    renderIcon(name, theme = 'outline') {
        if ((theme === 'outline' || theme === 'solid') && isUaiIcon(theme, name)) {
            return h("uai-icon", { class: "uai-tabs__icon", name: name, theme: theme, size: "small", "aria-hidden": "true" });
        }
        warnOnce('uai-tab-group', `legacy-icon:${theme}:${name}`, `Using legacy icon "${name}" (${theme}) for compatibility. Prefer a UAI icon name.`);
        const legacyTheme = theme === 'solid' ? 'solid' : 'outline';
        const type = theme === 'emoji' ? 'emoji' : theme === 'logos' ? 'logo' : 'icon';
        return h("bds-icon", { class: "uai-tabs__icon", name: name, theme: legacyTheme, type: type, size: "small", "aria-hidden": "true" });
    }
    renderBadge(item) {
        const shape = supported('badgeShape', item.badgeShape, ['circle', 'square', 'triangle', 'triangle-reverse', 'polygon'], 'circle');
        return (h("uai-badge", { class: "uai-tabs__badge", shape: shape, color: item.badgeColor, number: item.badgeNumber, icon: item.badgeIcon, animation: item.badgeAnimation }));
    }
    render() {
        const align = supported('align', this.align, ['left', 'center', 'right'], 'center');
        const language = supported('language', this.language, ['pt_BR', 'en_US', 'es_ES'], 'pt_BR');
        const labels = LABELS[language];
        const selected = this.items.find((item) => item.open);
        return (h(Host, { key: '26f9c3804a1c5b0a7e532de19767a29f87c7f9c6' }, h("div", { key: 'e268ebfcc2177bcf1f5ed44fe374e782550a894d', class: "uai-tabs" }, h("div", { key: '1f7ab8174bafebda98fd48a9b68280e77acb5e07', class: { 'uai-tabs__header': true, [`uai-tabs__header--${align}`]: true }, style: this.styles(selected === null || selected === void 0 ? void 0 : selected.headerStyle) }, h("div", { key: '42136f4c76e0bfbe2aa4364712bb05282a35c82d', class: { 'uai-tabs__navigation': true,
                'uai-tabs__navigation--overflow': this.canScrollPrev || this.canScrollNext,
                'uai-tabs__navigation--prev': this.canScrollPrev, 'uai-tabs__navigation--next': this.canScrollNext } }, h("uai-button", { key: '14ad2ec7012bd48f675aeffbe0a2cfb860d82542', class: { 'uai-tabs__arrow': true, 'uai-tabs__arrow--hidden': !this.canScrollPrev }, variant: "text", color: "content", size: "short", icon: "arrow-left", "aria-label": labels.previous, dataTest: this.dtButtonPrev, ref: (el) => this.prevButton = el, onUaiClick: () => this.scroll(-1) }), h("div", { key: 'd6f1d3eb314b208436ed71be68963970103884d6', class: "uai-tabs__viewport", ref: (el) => this.viewport = el, onScroll: this.updateOverflow }, h("div", { key: '723d283904418bd48469cfa8ed6496d6a593ba77', class: "uai-tabs__list", role: "tablist", "aria-label": this.ariaLabel || undefined, "aria-labelledby": this.ariaLabelledBy || undefined, ref: (el) => this.track = el }, h("span", { key: 'fcd5b77be66098d3fbd8ff6d70bfe46d792b23f9', "aria-hidden": "true", class: "uai-tabs__indicator", ref: (el) => this.indicator = el }), this.items.map((item, index) => {
            var _a;
            if (!((_a = (item.ariaLabel || item.label)) === null || _a === void 0 ? void 0 : _a.trim())) {
                warnOnce('uai-tab-group', `unnamed:${item.element.id}`, 'Each tab requires label or aria-label, including icon-only tabs.');
            }
            return (h("button", { key: item.element.id, id: this.tabId(index), type: "button", role: "tab", "aria-controls": item.element.id, "aria-selected": String(item.open), "aria-disabled": String(item.disable), "aria-label": item.ariaLabel || item.label || undefined, "aria-invalid": item.error ? 'true' : undefined, tabIndex: !item.disable && this.focusedItem === item.element ? 0 : -1, class: { 'uai-tabs__tab': true, 'uai-tabs__tab--open': item.open,
                    'uai-tabs__tab--disabled': item.disable, 'uai-tabs__tab--error': item.error,
                    'uai-tabs__tab--icon-only': item.iconOnly }, onFocus: () => {
                    if (!item.disable)
                        this.focusedItem = item.element;
                }, onClick: () => this.activate(item), onKeyDown: (event) => this.handleKeyDown(event, item) }, item.icon && item.iconPosition === 'left' && this.renderIcon(item.icon, item.iconTheme), item.badge && item.badgePosition === 'left' && this.renderBadge(item), !item.iconOnly && h("uai-typo", { tag: "span", variant: "body-base", bold: "medium", margin: false, noWrap: true }, item.label), item.error && h("uai-icon", { class: "uai-tabs__icon", name: "warning", size: "small", "aria-hidden": "true" }), item.icon && item.iconPosition === 'right' && this.renderIcon(item.icon, item.iconTheme), item.badge && item.badgePosition === 'right' && this.renderBadge(item)));
        }))), h("uai-button", { key: 'acc6707e7c30a5fe4b087c81f3571022118e9037', class: { 'uai-tabs__arrow': true, 'uai-tabs__arrow--hidden': !this.canScrollNext }, variant: "text", color: "content", size: "short", icon: "arrow-right", "aria-label": labels.next, dataTest: this.dtButtonNext, ref: (el) => this.nextButton = el, onUaiClick: () => this.scroll(1) }))), h("div", { key: 'bcd9aa99862132216b1cb08bce77c4cef04d5ca3', class: { 'uai-tabs__content': true, 'uai-tabs__content--scrollable': this.contentScrollable }, style: this.styles(selected === null || selected === void 0 ? void 0 : selected.contentStyle) }, h("slot", { key: '20f8c48e52f88b3335cc0bb148b199c3eea97421', onSlotchange: () => this.loaded && this.syncItems() })))));
    }
    static get is() { return "uai-tab-group"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-tab-group.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-tab-group.css"]
        };
    }
    static get properties() {
        return {
            "contentScrollable": {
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
                    "text": "Enables scrolling of panel content. Use for constrained containers; pair with container height; avoid nested scrolling without need."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "content-scrollable",
                "defaultValue": "true"
            },
            "align": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "'left' | 'center' | 'right'",
                    "resolved": "\"center\" | \"left\" | \"right\"",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Header alignment: left, center or right. Use to fit the surrounding layout; pair with floating tabs; avoid unsupported values."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "align",
                "defaultValue": "'center'"
            },
            "dtButtonPrev": {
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
                    "text": "Previous scroll button data-test. Use for automation; pair with dtButtonNext; avoid using it as an accessible label."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "dt-button-prev",
                "defaultValue": "null"
            },
            "dtButtonNext": {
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
                    "text": "Next scroll button data-test. Use for automation; pair with dtButtonPrev; avoid using it as an accessible label."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "dt-button-next",
                "defaultValue": "null"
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
                    "text": "Accessible tablist name. Use for distinguishing groups; pair with item labels; avoid unnamed groups when several are present."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "aria-label",
                "defaultValue": "null"
            },
            "ariaLabelledBy": {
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
                    "text": "Accessible tablist name references. Use for an existing heading; pair with that heading's ID; avoid broken references."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "aria-labelledby",
                "defaultValue": "null"
            },
            "language": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "'pt_BR' | 'en_US' | 'es_ES'",
                    "resolved": "\"en_US\" | \"es_ES\" | \"pt_BR\"",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Scroll control language, pt_BR, en_US or es_ES. Use for built-in labels; pair with translated item labels; avoid translating consumer content implicitly."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "language",
                "defaultValue": "'pt_BR'"
            }
        };
    }
    static get states() {
        return {
            "items": {},
            "canScrollPrev": {},
            "canScrollNext": {},
            "focusedItem": {}
        };
    }
    static get events() {
        return [{
                "method": "uaiTabChange",
                "name": "uaiTabChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Activated item element, including reactivation. Use for controlled selection; pair with item.open; avoid expecting a string group ID."
                },
                "complexType": {
                    "original": "HTMLUaiTabItemElement",
                    "resolved": "HTMLUaiTabItemElement",
                    "references": {
                        "HTMLUaiTabItemElement": {
                            "location": "global",
                            "id": "global::HTMLUaiTabItemElement"
                        }
                    }
                }
            }, {
                "method": "uaiTabDisabled",
                "name": "uaiTabDisabled",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Item element whose disabled header was activated. Use for unavailable-action feedback; pair with disable; avoid treating it as a disable prop change."
                },
                "complexType": {
                    "original": "HTMLUaiTabItemElement",
                    "resolved": "HTMLUaiTabItemElement",
                    "references": {
                        "HTMLUaiTabItemElement": {
                            "location": "global",
                            "id": "global::HTMLUaiTabItemElement"
                        }
                    }
                }
            }];
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "align",
                "methodName": "alignmentChanged"
            }];
    }
    static get listeners() {
        return [{
                "name": "uaiTabItemUpdate",
                "method": "itemUpdated",
                "target": undefined,
                "capture": false,
                "passive": false
            }];
    }
}
