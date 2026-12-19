import { Host, h } from "@stencil/core";
import { isUaiIcon } from "../../globals/uai-icons";
import { warnDeprecated, warnLegacyValue, warnOnce } from "../../utils/deprecation";
import { linkRel } from "../../utils/link-rel";
const VARIANTS = ['solid', 'outline', 'text'];
const COLORS = ['primary', 'content', 'negative', 'positive'];
const SIZES = ['compact', 'short', 'medium', 'large'];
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
    warnLegacyValue('uai-button', prop, value, fallback);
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
/**
 * Button that triggers an action. Use variant "solid" for the main action of a screen and "outline" or "text" for the others;
 * color says what the action does (primary, content, positive, negative). With `href` it is a link that looks the same, for
 * navigation to another page: it opens in another tab with the browser's own gestures.
 * The label is the children. Icons use UaiIcon names. Wrap the app in UaiThemeProvider.
 *
 * @slot - Label of the button. Put the left icon and the label together here when using groupIcon.
 * @part button - The native button element, or the native link (`a`) with href.
 */
export class UaiButton {
    constructor() {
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
         * Color of the button. Can be one of:
         * 'primary', 'content', 'negative', 'positive'.
         */
        this.color = 'primary';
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
        /** Whether the consumer chose a color; a legacy variant only sets the color when it did not. */
        this.colorIsExplicit = false;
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
    colorChanged() {
        this.colorIsExplicit = true;
    }
    warnDeprecated() {
        if (this.groupIcon !== undefined) {
            warnDeprecated('uai-button', 'groupIcon', 'Put the left icon and the label together in the default slot.');
        }
        if (this.bdsLoading !== undefined) {
            warnDeprecated('uai-button', 'bdsLoading', 'Use "loading" instead.');
        }
        if (this.bdsLoadingVariant !== undefined) {
            warnDeprecated('uai-button', 'bdsLoadingVariant');
        }
        if (this.bdsLoadingColor !== undefined) {
            warnDeprecated('uai-button', 'bdsLoadingColor');
        }
    }
    componentWillLoad() {
        this.colorIsExplicit = this.el.hasAttribute('color') || (this.color != null && this.color !== 'primary');
        this.warnDeprecated();
        this.updateHasLabel();
    }
    componentDidLoad() {
        if (!hasThemeRoot(this.el)) {
            warnOnce('uai-button', 'theme-root', 'No [data-uai-theme] ancestor found. Wrap UAI components in <uai-theme-provider>.');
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
        var _a;
        const color = supported('color', this.color, COLORS, 'primary');
        const raw = String((_a = this.variant) !== null && _a !== void 0 ? _a : 'solid');
        if (VARIANTS.includes(raw))
            return { variant: raw, color };
        const legacy = LEGACY_VARIANTS[raw];
        if (!legacy)
            return { variant: supported('variant', raw, VARIANTS, 'solid'), color };
        const mappedColor = this.colorIsExplicit ? color : legacy.color || color;
        warnLegacyValue('uai-button', 'variant', raw, `variant="${legacy.variant}" color="${mappedColor}"`);
        return { variant: legacy.variant, color: mappedColor };
    }
    /** Current size; a legacy bds-button size maps to its equivalent. */
    resolveSize() {
        var _a;
        const raw = String((_a = this.size) !== null && _a !== void 0 ? _a : 'medium');
        const legacy = LEGACY_SIZES[raw];
        if (!legacy)
            return supported('size', raw, SIZES, 'medium');
        warnLegacyValue('uai-button', 'size', raw, legacy);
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
        const proxy = document.createElement('button');
        proxy.type = this.type;
        proxy.style.display = 'none';
        form.appendChild(proxy);
        proxy.click();
        proxy.remove();
    }
    renderIcon(name, size, position) {
        const theme = this.iconTheme === 'solid' ? 'solid' : 'outline';
        const classes = { button__icon: true, [`button__icon--${position}`]: true };
        if (this.typeIcon === 'icon' && isUaiIcon(theme, name)) {
            return h("uai-icon", { class: classes, name: name, theme: theme, "aria-hidden": "true" });
        }
        warnOnce('uai-button', `icon:${theme}:${this.typeIcon}:${name}`, `"${name}" is not in the UAI icon set (theme "${theme}", type "${this.typeIcon}"). Falling back to the legacy bds-icon, which is deprecated here.`);
        return (h("bds-icon", { class: classes, name: name, theme: this.iconTheme, type: this.typeIcon, color: "inherit", size: ICON_SIZE[size], "aria-hidden": "true" }));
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
            warnOnce('uai-button', 'icon-only-accessible-name', 'Icon-only buttons require an aria-label.');
        }
        const left = loading ? (h("span", { class: "button__spinner", "aria-hidden": "true" })) : leftIconName ? (this.renderIcon(leftIconName, size, 'left')) : null;
        const right = rightIconName && !(iconOnly && loading) ? this.renderIcon(rightIconName, size, 'right') : null;
        const label = (h("span", { class: { button__label: true, 'button__label--hidden': !this.hasLabel } }, h("uai-typo", { class: "button__typo", tag: "span", variant: size === 'compact' ? 'caption' : 'body-base', bold: "medium", margin: false, noWrap: true }, h("slot", { onSlotchange: this.updateHasLabel }))));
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
            grouped ? (h("span", { class: "button__group" }, left, label)) : ([left, label]),
            right,
        ];
        const host = {
            'uai-button--block': this.block || this.fullWidth,
            'uai-button--group': !!this.position,
        };
        if (this.href) {
            // A link: no address while disabled or loading (it does not navigate, and says so).
            const inactive = this.disabled || loading;
            const rel = linkRel(this.target, this.rel);
            return (h(Host, { class: host }, h("a", { class: Object.assign(Object.assign({}, classes), { 'button--disabled': this.disabled }), part: "button", href: inactive ? undefined : this.href, target: inactive ? undefined : this.target || undefined, rel: inactive ? undefined : rel, role: inactive ? 'link' : undefined, "aria-disabled": inactive ? 'true' : undefined, "aria-busy": loading ? 'true' : undefined, "aria-label": this.ariaLabel || undefined, "data-test": this.dataTest, onClick: this.handleClick }, content)));
        }
        return (h(Host, { class: host }, h("button", { class: classes, part: "button", type: "button", disabled: this.disabled, "aria-disabled": loading ? 'true' : undefined, "aria-busy": loading ? 'true' : undefined, "aria-label": this.ariaLabel || undefined, "aria-expanded": this.ariaExpanded, "aria-haspopup": this.ariaHaspopup || undefined, "aria-pressed": this.active === undefined ? undefined : String(this.active), "data-test": this.dataTest, onClick: this.handleClick }, content)));
    }
    static get is() { return "uai-button"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-button.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-button.css"]
        };
    }
    static get properties() {
        return {
            "block": {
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
                    "text": "If true, the button takes the full width of its container."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "block",
                "defaultValue": "false"
            },
            "fullWidth": {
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
                    "text": "If true, the button takes the full width of its container with centered content."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "full-width",
                "defaultValue": "false"
            },
            "justifyContent": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiButtonJustifyContent",
                    "resolved": "\"center\" | \"space-between\"",
                    "references": {
                        "UaiButtonJustifyContent": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-button/uai-button.tsx",
                            "id": "src/components/uai-button/uai-button.tsx::UaiButtonJustifyContent"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Horizontal alignment of the button content. Can be one of:\n'center' (default), 'space-between' (left content to the left, right content to the right)."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "justify-content",
                "defaultValue": "'center'"
            },
            "groupIcon": {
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
                    "tags": [{
                            "name": "deprecated",
                            "text": "Put the left icon and the label together in the default slot instead.\nIf true, keeps the left icon together with the label when justifyContent is 'space-between'."
                        }],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "group-icon"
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
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "If true, the button is disabled."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "disabled",
                "defaultValue": "false"
            },
            "color": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "UaiButtonColor",
                    "resolved": "\"content\" | \"negative\" | \"positive\" | \"primary\"",
                    "references": {
                        "UaiButtonColor": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-button/uai-button.tsx",
                            "id": "src/components/uai-button/uai-button.tsx::UaiButtonColor"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Color of the button. Can be one of:\n'primary', 'content', 'negative', 'positive'."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "color",
                "defaultValue": "'primary'"
            },
            "size": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "UaiButtonSize",
                    "resolved": "\"compact\" | \"large\" | \"medium\" | \"short\"",
                    "references": {
                        "UaiButtonSize": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-button/uai-button.tsx",
                            "id": "src/components/uai-button/uai-button.tsx::UaiButtonSize"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Size of the button. Can be one of:\n'compact' (`control-height/compact`), 'short' (`control-height/short`), 'medium' (`control-height/medium`), 'large' (`control-height/large`).\nThe legacy bds-button values are deprecated and still accepted with a warning: 'tall' renders 'large' and 'standard' renders 'medium'."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "size",
                "defaultValue": "'medium'"
            },
            "variant": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "UaiButtonVariant",
                    "resolved": "\"outline\" | \"solid\" | \"text\"",
                    "references": {
                        "UaiButtonVariant": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-button/uai-button.tsx",
                            "id": "src/components/uai-button/uai-button.tsx::UaiButtonVariant"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Visual style of the button. Can be one of:\n'solid', 'outline', 'text'.\nThe legacy bds-button values are deprecated and still accepted with a warning, mapped to their current pair:\n'primary' (solid primary), 'secondary' and 'secondary--white' (outline content), 'tertiary' and 'ghost' (text content),\n'delete' (solid negative), 'dashed' (outline content) and 'facebook' (outline). An explicit color wins over the mapped one."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "variant",
                "defaultValue": "'solid'"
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
                    "text": "Icon rendered before the label. Uses the bds-icon component. Takes precedence over iconLeft."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "icon",
                "defaultValue": "null"
            },
            "iconLeft": {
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
                    "text": "Icon rendered before the label. Uses the bds-icon component."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "icon-left",
                "defaultValue": "null"
            },
            "iconRight": {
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
                    "text": "Icon rendered after the label. Uses the bds-icon component."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "icon-right",
                "defaultValue": "null"
            },
            "arrow": {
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
                    "text": "If true, renders an 'arrow-right' icon after the label."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "arrow",
                "defaultValue": "false"
            },
            "href": {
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
                    "text": "Address the button leads to. With it, the button renders a link (an `a` element) with the same look: it opens in another\ntab with the browser's own gestures (right click, Ctrl+click, the middle button). Use for navigation; keep the button for\nactions. uaiClick still fires with the native click, so an app router can call `preventDefault()` on a plain click and\nnavigate itself. Disabled or loading, the link has no address."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "href",
                "defaultValue": "null"
            },
            "target": {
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
                    "text": "Where the link opens, such as `_blank` for another tab. Only with href."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "target",
                "defaultValue": "null"
            },
            "rel": {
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
                    "text": "Relationship of the link to the page it leads to. Only with href; `noopener` is added for `_blank`."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "rel",
                "defaultValue": "null"
            },
            "type": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiButtonType",
                    "resolved": "\"button\" | \"reset\" | \"submit\"",
                    "references": {
                        "UaiButtonType": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-button/uai-button.tsx",
                            "id": "src/components/uai-button/uai-button.tsx::UaiButtonType"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Type of the button. Can be one of:\n'button', 'submit', 'reset'. 'submit' and 'reset' act on the enclosing form."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "type",
                "defaultValue": "'button'"
            },
            "iconTheme": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiButtonIconTheme",
                    "resolved": "\"outline\" | \"solid\"",
                    "references": {
                        "UaiButtonIconTheme": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-button/uai-button.tsx",
                            "id": "src/components/uai-button/uai-button.tsx::UaiButtonIconTheme"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Theme of the icons. Can be one of:\n'outline', 'solid'."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "icon-theme",
                "defaultValue": "'outline'"
            },
            "typeIcon": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiButtonIconType",
                    "resolved": "\"emoji\" | \"icon\" | \"logo\"",
                    "references": {
                        "UaiButtonIconType": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-button/uai-button.tsx",
                            "id": "src/components/uai-button/uai-button.tsx::UaiButtonIconType"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Type of the icons. Can be one of:\n'icon', 'logo', 'emoji'."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "type-icon",
                "defaultValue": "'icon'"
            },
            "loading": {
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
                    "text": "If true, shows a loading spinner and blocks uaiClick."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "loading",
                "defaultValue": "false"
            },
            "bdsLoading": {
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
                    "tags": [{
                            "name": "deprecated",
                            "text": "Use loading instead.\nLegacy alias of loading kept from bds-button. Use only while migrating; pair with nothing; avoid in new code: true\nalso shows the spinner and blocks uaiClick."
                        }],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "bds-loading"
            },
            "bdsLoadingVariant": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "LoadingSpinnerVariant",
                    "resolved": "\"delete\" | \"ghost\" | \"primary\" | \"secondary\" | \"tertiary\"",
                    "references": {
                        "LoadingSpinnerVariant": {
                            "location": "import",
                            "path": "../loading-spinner/loading-spinner",
                            "id": "src/components/loading-spinner/loading-spinner.tsx::LoadingSpinnerVariant",
                            "referenceLocation": "LoadingSpinnerVariant"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [{
                            "name": "deprecated",
                            "text": "The spinner follows the button variant and color. This prop has no effect."
                        }],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "bds-loading-variant"
            },
            "bdsLoadingColor": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "colorsVariants",
                    "resolved": "\"content\" | \"light\" | \"main\" | \"negative\" | \"positive\"",
                    "references": {
                        "colorsVariants": {
                            "location": "import",
                            "path": "../loading-spinner/loading-spinner",
                            "id": "src/components/loading-spinner/loading-spinner.tsx::colorsVariants",
                            "referenceLocation": "colorsVariants"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [{
                            "name": "deprecated",
                            "text": "The spinner follows the button variant and color. This prop has no effect."
                        }],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "bds-loading-color"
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
                    "text": "Accessible name of the button. Required when the button has no visible label."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "aria-label",
                "defaultValue": "null"
            },
            "ariaExpanded": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "'true' | 'false'",
                    "resolved": "\"false\" | \"true\"",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Expansion state of a controlled panel. Use on disclosure actions; pair with an overlay; avoid on unrelated buttons."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "aria-expanded",
                "defaultValue": "null"
            },
            "ariaHaspopup": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "'true' | 'menu' | 'listbox' | 'tree' | 'grid' | 'dialog'",
                    "resolved": "\"dialog\" | \"grid\" | \"listbox\" | \"menu\" | \"tree\" | \"true\"",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Type of popup the button opens. Use on activators of menus, listboxes and dialogs, such as uai-dropdown; pair with\naria-expanded; avoid on buttons that do not open a popup."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "aria-haspopup",
                "defaultValue": "null"
            },
            "ariaControls": {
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
                    "text": "Ids of the elements the button controls, separated by spaces, such as the uai-datepicker it opens. Use on\nactivators of a panel; pair with aria-expanded; avoid on buttons that do not control another element. The ids are\nlooked up in the button's document or shadow root."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "aria-controls",
                "defaultValue": "null"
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
                    "text": "Data test is the prop to specifically test the component action object."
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
            "active": {},
            "position": {},
            "direction": {},
            "hasLabel": {}
        };
    }
    static get events() {
        return [{
                "method": "uaiClick",
                "name": "uaiClick",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the button is activated by click, Enter or Space. Carries the native click event.\nNot emitted while the button is disabled or loading."
                },
                "complexType": {
                    "original": "MouseEvent",
                    "resolved": "MouseEvent",
                    "references": {
                        "MouseEvent": {
                            "location": "global",
                            "id": "global::MouseEvent"
                        }
                    }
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
                        },
                        "HTMLElement": {
                            "location": "global",
                            "id": "global::HTMLElement"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Focuses the native button (or link). Use to restore keyboard focus; pair with overlays; avoid accessing the button Shadow DOM.",
                    "tags": []
                }
            },
            "isActive": {
                "complexType": {
                    "signature": "(value: boolean) => Promise<void>",
                    "parameters": [{
                            "name": "value",
                            "type": "boolean",
                            "docs": ""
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
                    "text": "Sets the active (pressed) state of the button.",
                    "tags": []
                }
            },
            "setPosition": {
                "complexType": {
                    "signature": "(position: UaiButtonPosition) => Promise<void>",
                    "parameters": [{
                            "name": "position",
                            "type": "\"first\" | \"last\" | \"middle\"",
                            "docs": ""
                        }],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        },
                        "UaiButtonPosition": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-button/uai-button.tsx",
                            "id": "src/components/uai-button/uai-button.tsx::UaiButtonPosition"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Sets the position of the button inside a group.",
                    "tags": []
                }
            },
            "setDirection": {
                "complexType": {
                    "signature": "(direction: UaiButtonDirection) => Promise<void>",
                    "parameters": [{
                            "name": "direction",
                            "type": "\"row\" | \"column\"",
                            "docs": ""
                        }],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        },
                        "UaiButtonDirection": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-button/uai-button.tsx",
                            "id": "src/components/uai-button/uai-button.tsx::UaiButtonDirection"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Sets the direction of the group the button belongs to.",
                    "tags": []
                }
            },
            "setSize": {
                "complexType": {
                    "signature": "(size: UaiButtonSize) => Promise<void>",
                    "parameters": [{
                            "name": "size",
                            "type": "\"medium\" | \"large\" | \"short\" | \"compact\"",
                            "docs": ""
                        }],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        },
                        "UaiButtonSize": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-button/uai-button.tsx",
                            "id": "src/components/uai-button/uai-button.tsx::UaiButtonSize"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Sets the size of the button.",
                    "tags": []
                }
            },
            "setColor": {
                "complexType": {
                    "signature": "(color: UaiButtonColor) => Promise<void>",
                    "parameters": [{
                            "name": "color",
                            "type": "\"content\" | \"positive\" | \"negative\" | \"primary\"",
                            "docs": ""
                        }],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        },
                        "UaiButtonColor": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-button/uai-button.tsx",
                            "id": "src/components/uai-button/uai-button.tsx::UaiButtonColor"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Sets the color of the button.",
                    "tags": []
                }
            },
            "setVariant": {
                "complexType": {
                    "signature": "(variant: UaiButtonVariant) => Promise<void>",
                    "parameters": [{
                            "name": "variant",
                            "type": "\"outline\" | \"solid\" | \"text\"",
                            "docs": ""
                        }],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        },
                        "UaiButtonVariant": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-button/uai-button.tsx",
                            "id": "src/components/uai-button/uai-button.tsx::UaiButtonVariant"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Sets the variant of the button.",
                    "tags": []
                }
            }
        };
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "color",
                "methodName": "colorChanged"
            }, {
                "propName": "groupIcon",
                "methodName": "warnDeprecated"
            }, {
                "propName": "bdsLoading",
                "methodName": "warnDeprecated"
            }, {
                "propName": "bdsLoadingVariant",
                "methodName": "warnDeprecated"
            }, {
                "propName": "bdsLoadingColor",
                "methodName": "warnDeprecated"
            }];
    }
}
