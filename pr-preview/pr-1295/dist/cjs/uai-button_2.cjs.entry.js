'use strict';

var index = require('./index-JW9Yq-qX.js');
var uaiIcons = require('./uai-icons-ccPWG-eM.js');
var deprecation = require('./deprecation-sR0KZkQo.js');
var linkRel = require('./link-rel-DP_QcsDQ.js');

const uaiButtonCss = () => `:host{display:-ms-inline-flexbox;display:inline-flex;position:relative;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;max-width:100%;vertical-align:middle}:host(.uai-button--block){display:-ms-flexbox;display:flex;width:100%}:host(.uai-button--group){width:auto}.button{--button-height:var(--uai-control-height-medium, 2.5rem);--button-padding-x:var(--uai-spacing-sm, 0.75rem);--button-radius:var(--uai-radius-lg, 0.75rem);--button-icon-size:var(--uai-sizing-lg, 1.5rem);--button-bg:transparent;--button-bg-hover:var(--button-bg);--button-bg-pressed:var(--button-bg);--button-fg:var(--uai-content-primary, #242729);--button-border:transparent;--button-overlay-hover:transparent;--button-overlay-pressed:transparent;position:relative;display:-ms-inline-flexbox;display:inline-flex;-ms-flex:1 1 auto;flex:1 1 auto;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;gap:var(--uai-spacing-xs, 0.5rem);-webkit-box-sizing:border-box;box-sizing:border-box;min-width:0;min-height:var(--button-height);margin:0;padding:0 var(--button-padding-x);border:var(--uai-border-width-default, 1px) solid var(--button-border);border-radius:var(--button-radius);background-color:var(--button-bg);color:var(--button-fg);white-space:nowrap;text-decoration:none;cursor:pointer;-webkit-appearance:none;-moz-appearance:none;appearance:none;outline:none;-webkit-transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.button{-webkit-transition:none;transition:none}}.button::after{content:"";position:absolute;inset:calc(-1 * var(--uai-border-width-default, 1px));border-radius:inherit;background-color:transparent;pointer-events:none;-webkit-transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.button::after{-webkit-transition:none;transition:none}}.button:hover{background-color:var(--button-bg-hover)}.button:hover::after{background-color:var(--button-overlay-hover)}.button:active,.button.button--active{background-color:var(--button-bg-pressed)}.button:active::after,.button.button--active::after{background-color:var(--button-overlay-pressed)}.button:focus-visible{outline:var(--uai-border-width-thick, 2px) solid var(--uai-border-ring, #242729);outline-offset:var(--uai-spacing-3xs, 0.125rem)}.button:disabled,.button.button--disabled{opacity:var(--uai-opacity-disabled, 0.5);cursor:not-allowed}.button:disabled,.button.button--disabled,.button.button--loading{background-color:var(--button-bg)}.button:disabled::after,.button.button--disabled::after,.button.button--loading::after{background-color:transparent}.button.button--loading{cursor:progress}.button--size-compact{--button-height:var(--uai-control-height-compact, 1.5rem);--button-padding-x:var(--uai-spacing-xs, 0.5rem);--button-radius:var(--uai-radius-md, 0.5rem);--button-icon-size:var(--uai-sizing-sm, 1rem)}.button--size-short{--button-height:var(--uai-control-height-short, 2rem);--button-icon-size:var(--uai-sizing-md, 1.25rem)}.button--size-large{--button-height:var(--uai-control-height-large, 3.5rem);--button-padding-x:var(--uai-spacing-md, 1rem)}.button--icon-only{min-width:var(--button-height);padding:0}.button--solid.button--color-primary{--button-bg:var(--uai-action-primary-default, #242729);--button-bg-hover:var(--uai-action-primary-hover, #181a1b);--button-bg-pressed:var(--uai-action-primary-pressed, #0a0a0a);--button-fg:var(--uai-action-primary-foreground, #ffffff)}.button--solid.button--color-content,.button--solid.button--color-positive,.button--solid.button--color-negative{--button-overlay-hover:var(--uai-overlay-hover, rgba(0, 0, 0, 0.08));--button-overlay-pressed:var(--uai-overlay-pressed, rgba(0, 0, 0, 0.16))}.button--solid.button--color-content{--button-bg:var(--uai-content-primary, #242729);--button-fg:var(--uai-surface-background, #f2f3f3)}.button--solid.button--color-positive{--button-bg:var(--uai-action-positive, #047857);--button-fg:var(--uai-action-positive-foreground, #ffffff)}.button--solid.button--color-negative{--button-bg:var(--uai-action-destructive, #cf0022);--button-fg:var(--uai-action-destructive-foreground, #ffffff)}.button--outline,.button--text{--button-bg:transparent;--button-bg-hover:var(--uai-action-outline-hover, #f2f3f3);--button-bg-pressed:var(--uai-action-outline-pressed, #e4e6e7)}.button--outline.button--color-primary,.button--text.button--color-primary{--button-fg:var(--uai-action-primary-default, #242729)}.button--outline.button--color-content,.button--text.button--color-content{--button-fg:var(--uai-content-primary, #242729)}.button--outline.button--color-positive,.button--text.button--color-positive{--button-fg:var(--uai-feedback-success, #047857)}.button--outline.button--color-negative,.button--text.button--color-negative{--button-fg:var(--uai-action-destructive, #cf0022)}.button--outline.button--color-primary,.button--outline.button--color-positive,.button--outline.button--color-negative{--button-border:var(--button-fg)}.button--outline.button--color-content{--button-border:var(--uai-border-input, #adb4b8)}.button--outline.button--color-content:hover:not(:disabled):not(.button--disabled):not(.button--loading),.button--outline.button--color-content:active:not(:disabled):not(.button--disabled):not(.button--loading){--button-border:var(--uai-content-secondary, #5f676d)}.button--outline.button--color-content:disabled,.button--outline.button--color-content.button--disabled{--button-border:var(--uai-border-default, #e4e6e7)}.button--justify-space-between{-ms-flex-pack:justify;justify-content:space-between}.button--position-row-first{border-top-right-radius:0;border-bottom-right-radius:0}.button--position-row-middle,.button--position-column-middle{border-radius:0}.button--position-row-last{border-top-left-radius:0;border-bottom-left-radius:0}.button--position-column-first{border-bottom-left-radius:0;border-bottom-right-radius:0}.button--position-column-last{border-top-left-radius:0;border-top-right-radius:0}.button__typo{--uai-typo-color:currentColor}.button__label{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center;min-width:0}.button__label--hidden{display:none}.button__group{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem)}.button__icon,.button__spinner{-ms-flex-negative:0;flex-shrink:0;pointer-events:none}.button__icon{--uai-icon-size:var(--button-icon-size);color:inherit}.button__spinner{--uai-spinner-size:var(--button-icon-size)}:host(.uai-button--group) .button{--button-border:transparent;border-radius:0}:host(.uai-button--group) .button:focus-visible{outline-offset:calc(-1 * var(--uai-spacing-3xs, 0.125rem))}`;

const VARIANTS = ['solid', 'outline', 'text'];
const COLORS$1 = ['primary', 'content', 'negative', 'positive'];
const SIZES$1 = ['compact', 'short', 'medium', 'large'];
const JUSTIFY = ['center', 'space-between'];
const ICON_SIZE = {
    compact: 'x-small',
    short: 'small',
    medium: 'medium',
    large: 'medium',
};
// Legacy bds-button values, mapped to the closest current pair (migration guide, table 3.1).
const LEGACY_VARIANTS = {
    primary: { variant: 'solid', color: 'primary' },
    secondary: { variant: 'outline', color: 'content' },
    'secondary--white': { variant: 'outline', color: 'content' },
    tertiary: { variant: 'text', color: 'content' },
    ghost: { variant: 'text', color: 'content' },
    dashed: { variant: 'outline', color: 'content' },
    facebook: { variant: 'outline' },
    delete: { variant: 'solid', color: 'negative' },
};
const LEGACY_SIZES = {
    tall: 'large',
    standard: 'medium',
};
const supported = (prop, value, allowed, fallback) => {
    if (allowed.includes(value))
        return value;
    deprecation.warnLegacyValue('uai-button', prop, value, fallback);
    return fallback;
};
const hasThemeRoot = (el) => {
    let node = el;
    while (node) {
        if (node.nodeType === Node.ELEMENT_NODE && node.hasAttribute('data-uai-theme'))
            return true;
        node = node.parentNode || node.host || null;
    }
    return false;
};
const UaiButton = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiClick = index.createEvent(this, "uaiClick");
        this.direction = 'row';
        this.hasLabel = true;
        /**
         * If true, the button takes the full width of its container.
         */
        this.block = false;
        /**
         * If true, the button takes the full width of its container with centered content.
         */
        this.fullWidth = false;
        /**
         * Horizontal alignment of the button content. Can be one of:
         * 'center' (default), 'space-between' (left content to the left, right content to the right).
         */
        this.justifyContent = 'center';
        /**
         * If true, the button is disabled.
         */
        this.disabled = false;
        /**
         * Size of the button. Can be one of:
         * 'compact' (`control-height/compact`), 'short' (`control-height/short`), 'medium' (`control-height/medium`), 'large' (`control-height/large`).
         * The legacy bds-button values are deprecated and still accepted with a warning: 'tall' renders 'large' and 'standard' renders 'medium'.
         */
        this.size = 'medium';
        /**
         * Visual style of the button. Can be one of:
         * 'solid', 'outline', 'text'.
         * The legacy bds-button values are deprecated and still accepted with a warning, mapped to their current pair:
         * 'primary' (solid primary), 'secondary' and 'secondary--white' (outline content), 'tertiary' and 'ghost' (text content),
         * 'delete' (solid negative), 'dashed' (outline content) and 'facebook' (outline). An explicit color wins over the mapped one.
         */
        this.variant = 'solid';
        /**
         * Icon rendered before the label. Uses the bds-icon component. Takes precedence over iconLeft.
         */
        this.icon = null;
        /**
         * Icon rendered before the label. Uses the bds-icon component.
         */
        this.iconLeft = null;
        /**
         * Icon rendered after the label. Uses the bds-icon component.
         */
        this.iconRight = null;
        /**
         * If true, renders an 'arrow-right' icon after the label.
         */
        this.arrow = false;
        /**
         * Address the button leads to. With it, the button renders a link (an `a` element) with the same look: it opens in another
         * tab with the browser's own gestures (right click, Ctrl+click, the middle button). Use for navigation; keep the button for
         * actions. uaiClick still fires with the native click, so an app router can call `preventDefault()` on a plain click and
         * navigate itself. Disabled or loading, the link has no address.
         */
        this.href = null;
        /**
         * Where the link opens, such as `_blank` for another tab. Only with href.
         */
        this.target = null;
        /**
         * Relationship of the link to the page it leads to. Only with href; `noopener` is added for `_blank`.
         */
        this.rel = null;
        /**
         * Type of the button. Can be one of:
         * 'button', 'submit', 'reset'. 'submit' and 'reset' act on the enclosing form.
         */
        this.type = 'button';
        /**
         * Theme of the icons. Can be one of:
         * 'outline', 'solid'.
         */
        this.iconTheme = 'outline';
        /**
         * Type of the icons. Can be one of:
         * 'icon', 'logo', 'emoji'.
         */
        this.typeIcon = 'icon';
        /**
         * If true, shows a loading spinner and blocks uaiClick.
         */
        this.loading = false;
        /**
         * Accessible name of the button. Required when the button has no visible label.
         */
        this.ariaLabel = null;
        /**
         * Expansion state of a controlled panel. Use on disclosure actions; pair with an overlay; avoid on unrelated buttons.
         */
        this.ariaExpanded = null;
        /**
         * Type of popup the button opens. Use on activators of menus, listboxes and dialogs, such as uai-dropdown; pair with
         * aria-expanded; avoid on buttons that do not open a popup.
         */
        this.ariaHaspopup = null;
        /**
         * Ids of the elements the button controls, separated by spaces, such as the uai-datepicker it opens. Use on
         * activators of a panel; pair with aria-expanded; avoid on buttons that do not control another element. The ids are
         * looked up in the button's document or shadow root.
         */
        this.ariaControls = null;
        /**
         * Data test is the prop to specifically test the component action object.
         */
        this.dataTest = null;
        this.updateHasLabel = () => {
            this.hasLabel = Array.from(this.el.childNodes).some((node) => node.nodeType === Node.ELEMENT_NODE ? true : node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== '');
        };
        this.handleClick = (ev) => {
            if (this.disabled || this.isLoading) {
                ev.preventDefault();
                ev.stopPropagation();
                return;
            }
            this.uaiClick.emit(ev);
            if (!this.href)
                this.actOnForm();
        };
    }
    /**
     * Focuses the native button (or link). Use to restore keyboard focus; pair with overlays; avoid accessing the button Shadow DOM.
     */
    async setFocus() {
        var _a, _b;
        (_b = (_a = this.el.shadowRoot) === null || _a === void 0 ? void 0 : _a.querySelector('.button')) === null || _b === void 0 ? void 0 : _b.focus();
    }
    /**
     * Sets the active (pressed) state of the button.
     */
    async isActive(value) {
        this.active = value;
    }
    /**
     * Sets the position of the button inside a group.
     */
    async setPosition(position) {
        this.position = position;
    }
    /**
     * Sets the direction of the group the button belongs to.
     */
    async setDirection(direction) {
        this.direction = direction;
    }
    /**
     * Sets the size of the button.
     */
    async setSize(size) {
        this.size = size;
    }
    /**
     * Sets the color of the button.
     */
    async setColor(color) {
        this.color = color;
    }
    /**
     * Sets the variant of the button.
     */
    async setVariant(variant) {
        this.variant = variant;
    }
    warnDeprecated() {
        if (this.groupIcon !== undefined) {
            deprecation.warnDeprecated('uai-button', 'groupIcon', 'Put the left icon and the label together in the default slot.');
        }
        if (this.bdsLoading !== undefined) {
            deprecation.warnDeprecated('uai-button', 'bdsLoading', 'Use "loading" instead.');
        }
        if (this.bdsLoadingVariant !== undefined) {
            deprecation.warnDeprecated('uai-button', 'bdsLoadingVariant');
        }
        if (this.bdsLoadingColor !== undefined) {
            deprecation.warnDeprecated('uai-button', 'bdsLoadingColor');
        }
    }
    componentWillLoad() {
        this.warnDeprecated();
        this.updateHasLabel();
    }
    componentDidLoad() {
        if (!hasThemeRoot(this.el)) {
            deprecation.warnOnce('uai-button', 'theme-root', 'No [data-uai-theme] ancestor found. Wrap UAI components in <uai-theme-provider>.');
        }
    }
    componentDidRender() {
        this.linkControls();
    }
    /**
     * aria-controls on the native button, inside the shadow root, cannot name ids of the page, so the controlled elements
     * are linked by element reference (ARIA element reflection), which may point to elements of an ancestor tree.
     */
    linkControls() {
        var _a;
        const button = (_a = this.el.shadowRoot) === null || _a === void 0 ? void 0 : _a.querySelector('.button');
        if (!button || !('ariaControlsElements' in button))
            return;
        const root = this.el.getRootNode();
        const controlled = (this.ariaControls || '')
            .split(' ')
            .filter(Boolean)
            .map((id) => { var _a; return (_a = root.getElementById) === null || _a === void 0 ? void 0 : _a.call(root, id); })
            .filter(Boolean);
        button.ariaControlsElements = controlled.length ? controlled : null;
    }
    get isLoading() {
        return !!(this.loading || this.bdsLoading);
    }
    /** Current variant and color; a legacy bds-button variant maps to its pair, and an explicit color wins. */
    resolveVariantAndColor() {
        var _a, _b, _c;
        const raw = String((_a = this.variant) !== null && _a !== void 0 ? _a : 'solid');
        const legacy = VARIANTS.includes(raw) ? undefined : LEGACY_VARIANTS[raw];
        const color = supported('color', (_c = (_b = this.color) !== null && _b !== void 0 ? _b : legacy === null || legacy === void 0 ? void 0 : legacy.color) !== null && _c !== void 0 ? _c : 'primary', COLORS$1, 'primary');
        if (!legacy)
            return { variant: supported('variant', raw, VARIANTS, 'solid'), color };
        deprecation.warnDeprecatedValue('uai-button', 'variant', raw, `variant="${legacy.variant}" color="${color}"`);
        return { variant: legacy.variant, color };
    }
    /** Current size; a legacy bds-button size maps to its equivalent. */
    resolveSize() {
        var _a;
        const raw = String((_a = this.size) !== null && _a !== void 0 ? _a : 'medium');
        const legacy = LEGACY_SIZES[raw];
        if (!legacy)
            return supported('size', raw, SIZES$1, 'medium');
        deprecation.warnDeprecatedValue('uai-button', 'size', raw, `size="${legacy}"`);
        return legacy;
    }
    // The native button lives in the shadow root, outside the light-DOM form, so a temporary native button
    // inside the form performs the submit or reset (keeping validation and the submit event).
    actOnForm() {
        if (this.type === 'button')
            return;
        const form = this.el.closest('form');
        if (!form)
            return;
        const proxy = document.createElement(index.transformTag('button'));
        proxy.type = this.type;
        proxy.style.display = 'none';
        form.appendChild(proxy);
        proxy.click();
        proxy.remove();
    }
    renderIcon(name, size, position) {
        const theme = this.iconTheme === 'solid' ? 'solid' : 'outline';
        const classes = { button__icon: true, [`button__icon--${position}`]: true };
        if (this.typeIcon === 'icon' && uaiIcons.isUaiIcon(theme, name)) {
            return index.h("uai-icon", { class: classes, name: name, theme: theme, "aria-hidden": "true" });
        }
        deprecation.warnOnce('uai-button', `icon:${theme}:${this.typeIcon}:${name}`, `"${name}" is not in the UAI icon set (theme "${theme}", type "${this.typeIcon}"). Falling back to the legacy bds-icon, which is deprecated here.`);
        return (index.h("bds-icon", { class: classes, name: name, theme: this.iconTheme, type: this.typeIcon, color: "inherit", size: ICON_SIZE[size], "aria-hidden": "true" }));
    }
    render() {
        const { variant, color } = this.resolveVariantAndColor();
        const size = this.resolveSize();
        const loading = this.isLoading;
        const justify = supported('justifyContent', this.justifyContent, JUSTIFY, 'center');
        const leftIconName = this.icon || this.iconLeft;
        const rightIconName = this.arrow ? 'arrow-right' : this.iconRight;
        const iconOnly = !this.hasLabel && !!(leftIconName || rightIconName);
        if (iconOnly && !this.ariaLabel) {
            deprecation.warnOnce('uai-button', 'icon-only-accessible-name', 'Icon-only buttons require an aria-label.');
        }
        const left = loading ? (index.h("uai-spinner", { class: "button__spinner", shape: "ring", color: "current", size: "extra-small", decorative: true })) : leftIconName ? (this.renderIcon(leftIconName, size, 'left')) : null;
        const right = rightIconName && !(iconOnly && loading) ? this.renderIcon(rightIconName, size, 'right') : null;
        const label = (index.h("span", { class: { button__label: true, 'button__label--hidden': !this.hasLabel } }, index.h("uai-typo", { class: "button__typo", tag: "span", variant: size === 'compact' ? 'caption' : 'body-base', bold: "medium", margin: false, noWrap: true }, index.h("slot", { onSlotchange: this.updateHasLabel }))));
        const grouped = this.groupIcon && justify === 'space-between' && left;
        const classes = {
            button: true,
            [`button--${variant}`]: true,
            [`button--color-${color}`]: true,
            [`button--size-${size}`]: true,
            [`button--justify-${justify}`]: true,
            [`button--position-${this.direction}-${this.position}`]: !!this.position,
            'button--icon-only': iconOnly,
            'button--active': !!this.active,
            'button--loading': loading,
        };
        const content = [
            grouped ? (index.h("span", { class: "button__group" }, left, label)) : ([left, label]),
            right,
        ];
        const host = {
            'uai-button--block': this.block || this.fullWidth,
            'uai-button--group': !!this.position,
        };
        if (this.href) {
            // A link: no address while disabled or loading (it does not navigate, and says so).
            const inactive = this.disabled || loading;
            const rel = linkRel.linkRel(this.target, this.rel);
            return (index.h(index.Host, { class: host }, index.h("a", { class: Object.assign(Object.assign({}, classes), { 'button--disabled': this.disabled }), part: "button", href: inactive ? undefined : this.href, target: inactive ? undefined : this.target || undefined, rel: inactive ? undefined : rel, role: inactive ? 'link' : undefined, "aria-disabled": inactive ? 'true' : undefined, "aria-busy": loading ? 'true' : undefined, "aria-label": this.ariaLabel || undefined, "data-test": this.dataTest, onClick: this.handleClick }, content)));
        }
        return (index.h(index.Host, { class: host }, index.h("button", { class: classes, part: "button", type: "button", disabled: this.disabled, "aria-disabled": loading ? 'true' : undefined, "aria-busy": loading ? 'true' : undefined, "aria-label": this.ariaLabel || undefined, "aria-expanded": this.ariaExpanded, "aria-haspopup": this.ariaHaspopup || undefined, "aria-pressed": this.active === undefined ? undefined : String(this.active), "data-test": this.dataTest, onClick: this.handleClick }, content)));
    }
    get el() { return index.getElement(this); }
    static get watchers() { return {
        "groupIcon": [{
                "warnDeprecated": 0
            }],
        "bdsLoading": [{
                "warnDeprecated": 0
            }],
        "bdsLoadingVariant": [{
                "warnDeprecated": 0
            }],
        "bdsLoadingColor": [{
                "warnDeprecated": 0
            }]
    }; }
};
UaiButton.style = uaiButtonCss();

const uaiSpinnerCss = () => `:host{--spinner-size:var(--uai-sizing-4xl, 4rem);--spinner-stroke:calc(var(--uai-border-width-thick, 2px) * 2);--spinner-color:var(--uai-content-primary, #242729);display:-ms-inline-flexbox;display:inline-flex;-ms-flex-negative:0;flex-shrink:0;vertical-align:middle;color:var(--spinner-color)}:host(.uai-spinner--extra-small){--spinner-size:var(--uai-sizing-sm, 1rem);--spinner-stroke:var(--uai-border-width-thick, 2px)}:host(.uai-spinner--small){--spinner-size:var(--uai-sizing-xl, 2rem);--spinner-stroke:calc(var(--uai-border-width-thick, 2px) * 1.5)}:host(.uai-spinner--color-light){--spinner-color:var(--uai-action-primary-foreground, #ffffff)}:host(.uai-spinner--color-content){--spinner-color:var(--uai-content-inverse, #ffffff)}:host(.uai-spinner--color-positive){--spinner-color:var(--uai-feedback-success, #047857)}:host(.uai-spinner--color-negative){--spinner-color:var(--uai-feedback-error, #b91c1c)}:host(.uai-spinner--color-current){--spinner-color:currentColor}.spinner{display:-ms-inline-flexbox;display:inline-flex;position:relative}.spinner__drawing{display:block;width:var(--uai-spinner-size, var(--spinner-size));height:var(--uai-spinner-size, var(--spinner-size));fill:none;stroke:currentColor;stroke-width:var(--spinner-stroke);stroke-linecap:round;-webkit-animation:uai-spinner-spin var(--uai-duration-loop, 800ms) var(--uai-easing-linear, cubic-bezier(0, 0, 1, 1)) infinite;animation:uai-spinner-spin var(--uai-duration-loop, 800ms) var(--uai-easing-linear, cubic-bezier(0, 0, 1, 1)) infinite}@media (prefers-reduced-motion: reduce){.spinner__drawing{-webkit-animation-duration:calc(var(--uai-duration-loop, 800ms) * 4);animation-duration:calc(var(--uai-duration-loop, 800ms) * 4)}}:host(.uai-spinner--lines) .spinner__drawing{-webkit-animation-timing-function:steps(12);animation-timing-function:steps(12)}.spinner__line{stroke-width:1.5}.spinner__track,.spinner__arc{vector-effect:non-scaling-stroke}.spinner__track{stroke:var(--uai-spinner-track, transparent)}.spinner__arc{stroke-dasharray:75 100}.spinner__label{position:absolute;width:var(--uai-sizing-2xs, 0.5rem);height:var(--uai-sizing-2xs, 0.5rem);margin:0;padding:0;overflow:hidden;-webkit-clip-path:inset(50%);clip-path:inset(50%);white-space:nowrap;border:0}@media (forced-colors: active){:host{--spinner-color:CanvasText}:host(.uai-spinner--color-current){--spinner-color:currentColor}}@-webkit-keyframes uai-spinner-spin{to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}@keyframes uai-spinner-spin{to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}`;

var __rest = (undefined && undefined.__rest) || function (s, e) {
    var t = {};
    for (var p in s)
        if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
            t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
const TAG = 'uai-spinner';
const SIZES = ['extra-small', 'small', 'standard'];
const COLORS = ['main', 'light', 'content', 'positive', 'negative', 'current'];
const SHAPES = ['lines', 'ring'];
const LABELS = {
    pt_BR: 'Carregando',
    en_US: 'Loading',
    es_ES: 'Cargando',
};
const LANGUAGES = Object.keys(LABELS);
// Twelve strokes around the center of a 24-unit box, from radius 6 to radius 11, every 30 degrees. The opacity grows
// clockwise up to the leading stroke, so the rotation leaves a fading trail.
const LINE_COUNT = 12;
const LINES = Array.from({ length: LINE_COUNT }, (_, index) => {
    const angle = (index * 2 * Math.PI) / LINE_COUNT;
    const round = (value) => Math.round(value * 100) / 100;
    return {
        x1: round(12 + 6 * Math.sin(angle)),
        y1: round(12 - 6 * Math.cos(angle)),
        x2: round(12 + 11 * Math.sin(angle)),
        y2: round(12 - 11 * Math.cos(angle)),
        opacity: round(0.1 + (0.9 * index) / (LINE_COUNT - 1)),
    };
});
const pick = (prop, value, allowed, fallback) => {
    if (allowed.includes(value))
        return value;
    if (value !== undefined && value !== null)
        deprecation.warnLegacyValue(TAG, prop, value, fallback);
    return fallback;
};
const UaiSpinner = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        /**
         * @deprecated Kept from bds-loading-spinner, where it never changed the drawing. Use color.
         */
        this.variant = 'primary';
        /**
         * Size: 'extra-small' (sizing/sm), 'small' (sizing/xl) or 'standard' (sizing/4xl, default, as in
         * bds-loading-spinner). Use 'extra-small' inline with text and in controls, 'standard' for an area that is loading;
         * pair with --uai-spinner-size to follow the size of an icon; avoid other values, which fall back to 'standard'.
         */
        this.size = 'standard';
        /**
         * Color: 'main' (content/primary, default), 'light' (action/primary/foreground, on a primary action), 'content'
         * (content/inverse, on surface/inverse), 'positive' (feedback/success), 'negative' (feedback/error) or 'current'
         * (the text color around it). Use 'current' inside buttons, badges and links; pair the others with the surface
         * they name; avoid status colors without a text that says the status.
         */
        this.color = 'main';
        /**
         * Drawing: 'lines' (default, twelve strokes that fade behind the leading one) or 'ring' (an arc, the
         * bds-loading-spinner look). Use 'ring' inside buttons and where a component already shows rings; pair 'ring' with
         * --uai-spinner-track to show the full circle; avoid mixing both drawings on the same screen.
         */
        this.shape = 'lines';
        /**
         * Language of the default label: 'pt_BR' (default), 'en_US' or 'es_ES'. Use the language of the interface; pair
         * with label to change the text; avoid other values, which fall back to 'pt_BR'.
         */
        this.language = 'pt_BR';
        /**
         * If true, the spinner is hidden from screen readers (no status role and no label). Use it when the parent
         * already says it is loading, such as a button with aria-busy or a visible "Salvando" text; avoid it when the
         * spinner is the only sign of the wait.
         */
        this.decorative = false;
        /**
         * Value of the data-test attribute of the status element. Use in automated tests; avoid styling by it.
         */
        this.dataTest = null;
        this.announce = false;
    }
    cancelAnnouncement() {
        if (this.frame !== undefined)
            cancelAnimationFrame(this.frame);
        this.frame = undefined;
        this.announce = false;
    }
    onDecorativeChange() {
        this.cancelAnnouncement();
    }
    disconnectedCallback() {
        this.cancelAnnouncement();
    }
    connectedCallback() {
        var _a;
        if ((_a = this.el.shadowRoot) === null || _a === void 0 ? void 0 : _a.querySelector('[role="status"]'))
            this.scheduleAnnouncement();
    }
    componentDidRender() {
        this.scheduleAnnouncement();
    }
    scheduleAnnouncement() {
        if (this.decorative || this.announce || this.frame !== undefined || typeof requestAnimationFrame === 'undefined')
            return;
        // Let the empty status reach the accessibility tree before changing its contents.
        this.frame = requestAnimationFrame(() => {
            this.frame = requestAnimationFrame(() => {
                this.frame = undefined;
                this.announce = true;
            });
        });
    }
    componentWillLoad() {
        if (this.variant && this.variant !== 'primary')
            deprecation.warnDeprecated(TAG, 'variant', 'Use color.');
    }
    get labelText() {
        if (this.label)
            return this.label;
        return LABELS[pick('language', this.language, LANGUAGES, 'pt_BR')];
    }
    renderDrawing(shape) {
        return (index.h("svg", { class: "spinner__drawing", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" }, shape === 'ring'
            ? [
                index.h("circle", { class: "spinner__track", cx: "12", cy: "12", r: "10.5" }),
                index.h("circle", { class: "spinner__arc", cx: "12", cy: "12", r: "10.5", pathLength: "100" }),
            ]
            : LINES.map((_a) => {
                var { opacity } = _a, line = __rest(_a, ["opacity"]);
                return index.h("line", Object.assign({ class: "spinner__line" }, line, { "stroke-opacity": opacity }));
            })));
    }
    render() {
        const size = pick('size', this.size, SIZES, 'standard');
        const color = pick('color', this.color, COLORS, 'main');
        const shape = pick('shape', this.shape, SHAPES, 'lines');
        return (index.h(index.Host, { key: '7bc05297730f581bfb83449fda9149530f881854', class: {
                [`uai-spinner--${size}`]: true,
                [`uai-spinner--color-${color}`]: true,
                [`uai-spinner--${shape}`]: true,
            }, "aria-hidden": this.decorative ? 'true' : null }, index.h("span", { key: '2b4fafcd66f302473bad9de812d026e22559e0f9', class: "spinner", part: "spinner", role: this.decorative ? null : 'status', "data-test": this.dataTest }, this.renderDrawing(shape), !this.decorative && index.h("span", { key: 'c838f350e996f5f558988e5056c4a4c834447964', class: "spinner__label" }, this.announce ? this.labelText : ''))));
    }
    get el() { return index.getElement(this); }
    static get watchers() { return {
        "decorative": [{
                "onDecorativeChange": 0
            }]
    }; }
};
UaiSpinner.style = uaiSpinnerCss();

exports.uai_button = UaiButton;
exports.uai_spinner = UaiSpinner;
