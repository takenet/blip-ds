import { r as registerInstance, c as createEvent, h, H as Host, g as getElement } from './index-DUwG7Zwx.js';
import { w as warnLegacyValue } from './deprecation-DsUpqeCg.js';

const uaiTableRowCss = () => `:host{--uai-table-row-overlay:transparent;display:grid;grid-template-columns:var(--uai-table-columns, repeat(auto-fit, minmax(0, 1fr)));-ms-flex-align:center;align-items:center;-webkit-box-sizing:border-box;box-sizing:border-box;width:100%;min-width:var(--uai-table-min-width, 100%);height:var(--uai-table-row-height, var(--uai-sizing-5xl, 4.5rem));background-color:var(--uai-surface-paper, #ffffff);background-image:-webkit-gradient(linear, left top, left bottom, from(var(--uai-table-row-overlay)), to(var(--uai-table-row-overlay)));background-image:linear-gradient(var(--uai-table-row-overlay), var(--uai-table-row-overlay));border-bottom:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7);-webkit-transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){:host{-webkit-transition:none;transition:none}}:host([data-size=large]){height:calc(var(--uai-sizing-5xl, 4.5rem) + var(--uai-sizing-sm, 1rem))}:host([selected]){--uai-table-row-overlay:var(--uai-overlay-selected, rgba(0, 0, 0, 0.06));--uai-icon-button-ghost-hover-bg:var(--uai-overlay-hover, rgba(0, 0, 0, 0.08));--uai-icon-button-ghost-pressed-bg:var(--uai-overlay-pressed, rgba(0, 0, 0, 0.16))}:host(:hover[clickable]){--uai-table-row-overlay:var(--uai-action-outline-hover, #f2f3f3);--uai-icon-button-ghost-hover-bg:var(--uai-overlay-hover, rgba(0, 0, 0, 0.08));--uai-icon-button-ghost-pressed-bg:var(--uai-overlay-pressed, rgba(0, 0, 0, 0.16));cursor:pointer}:host([clickable]):focus-visible{outline:var(--uai-border-width-thick, 2px) solid var(--uai-border-ring, #242729);outline-offset:var(--uai-spacing-3xs, 0.125rem)}:host([variant=bar]){--uai-table-row-overlay:transparent;--uai-icon-button-ghost-hover-bg:var(--uai-overlay-hover, rgba(0, 0, 0, 0.08));--uai-icon-button-ghost-pressed-bg:var(--uai-overlay-pressed, rgba(0, 0, 0, 0.16));position:-webkit-sticky;position:sticky;left:0;z-index:2;display:-ms-flexbox;display:flex;gap:var(--uai-spacing-md, 1rem);-ms-flex-align:center;align-items:center;width:100cqi;min-width:0;max-width:100cqi;height:var(--uai-control-height-large, 3.5rem);padding:var(--uai-spacing-xs, 0.5rem) var(--uai-spacing-lg, 1.5rem);background-color:var(--uai-action-outline-pressed, #e4e6e7);background-image:none}`;

const VARIANTS = ['row', 'bar'];
const SIZES = ['default', 'large'];
const INTERACTIVE_TAGS = new Set([
    'a',
    'button',
    'input',
    'select',
    'textarea',
    'label',
    'uai-checkbox',
    'uai-button',
    'uai-icon-button',
    'uai-switch',
    'uai-radio',
    'uai-select',
    'uai-input',
]);
const INTERACTIVE_ROLES = new Set(['button', 'checkbox', 'link', 'menuitem', 'option', 'radio', 'switch', 'tab']);
const isInteractiveTarget = (event, host) => {
    var _a;
    const path = typeof event.composedPath === 'function' ? event.composedPath() : [event.target];
    for (const node of path) {
        if (node === host)
            break;
        const el = node;
        if (!el || typeof el.tagName !== 'string')
            continue;
        if (INTERACTIVE_TAGS.has(el.tagName.toLowerCase()) || INTERACTIVE_ROLES.has(((_a = el.getAttribute) === null || _a === void 0 ? void 0 : _a.call(el, 'role')) || '')) {
            return true;
        }
    }
    return false;
};
const UaiTableRow = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        this.uaiRowClick = createEvent(this, "uaiRowClick");
        /** Marks the row as selected, sets aria-selected and applies the overlay/selected tint. Use when the row's selection control is checked; pair with that control; avoid using it as the only selection signal. */
        this.selected = false;
        /** Makes the whole row interactive: hover style, keyboard focus and Enter or Space activation. Use for rows that open details; clicks on nested controls (checkbox, buttons) do not trigger uaiRowClick. */
        this.clickable = false;
        /** Row appearance. row is a data or header row; bar is a full-width strip for bulk actions. Use bar above the rows; avoid bar for data. */
        this.variant = 'row';
        /** Row height density: default or large. Use large for taller multi-line content; pair with UaiTable size; avoid mixing sizes in the same table. */
        this.size = 'default';
        /** Test selector on the row. Use for automation; pair with semantic queries. Avoid styling by it. */
        this.dataTest = null;
        this.onClick = (event) => {
            if (!this.clickable || isInteractiveTarget(event, this.el))
                return;
            this.uaiRowClick.emit();
        };
        this.onKeyDown = (event) => {
            if (!this.clickable || event.target !== this.el)
                return;
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                this.el.click();
            }
        };
    }
    render() {
        const variant = VARIANTS.find((candidate) => candidate === this.variant) || 'row';
        if (variant !== this.variant)
            warnLegacyValue('uai-table-row', 'variant', this.variant, variant);
        const size = SIZES.find((candidate) => candidate === this.size) || 'default';
        if (size !== this.size)
            warnLegacyValue('uai-table-row', 'size', this.size, size);
        return (h(Host, { key: 'bfaa4f89aaed9504bf18e86ac316c84b515b72aa', role: "row", "aria-selected": this.selected ? 'true' : undefined, tabindex: this.clickable ? 0 : undefined, "data-size": size, "data-test": this.dataTest, onClick: this.onClick, onKeyDown: this.onKeyDown }, h("slot", { key: '284f5436d92233bf868f054065359ebf02a74e06' })));
    }
    get el() { return getElement(this); }
};
UaiTableRow.style = uaiTableRowCss();

export { UaiTableRow as uai_table_row };
