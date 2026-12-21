'use strict';

var index = require('./index-JW9Yq-qX.js');
var deprecation = require('./deprecation-eG43KjSD.js');
var linkRel = require('./link-rel-DP_QcsDQ.js');

const uaiChipTagCss = () => `:host{display:-ms-inline-flexbox;display:inline-flex;max-width:100%;vertical-align:middle}.chip{--chip-bg:var(--uai-action-primary-default, #242729);--chip-border:transparent;--chip-fg:var(--uai-action-primary-foreground, #ffffff);--chip-icon:var(--uai-content-inverse, #ffffff);display:-ms-inline-flexbox;display:inline-flex;-webkit-box-sizing:border-box;box-sizing:border-box;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-2xs, 0.25rem);min-width:0;max-width:100%;height:var(--uai-control-height-compact, 1.5rem);padding:var(--uai-spacing-3xs, 0.125rem) var(--uai-spacing-xs, 0.5rem);border:var(--uai-border-width-default, 1px) solid var(--chip-border);border-radius:var(--uai-radius-md, 0.5rem);background-color:var(--chip-bg);color:var(--chip-fg)}.chip--size-md{gap:var(--uai-spacing-xs, 0.5rem);height:var(--uai-control-height-short, 2rem);padding:var(--uai-spacing-2xs, 0.25rem) var(--uai-spacing-sm, 0.75rem);border-radius:var(--uai-radius-lg, 0.75rem)}.chip--outline{--chip-bg:transparent;--chip-border:var(--uai-border-input, #adb4b8);--chip-fg:var(--uai-content-primary, #242729);--chip-icon:var(--uai-content-primary, #242729)}.chip--info{--chip-bg:var(--uai-feedback-info-subtle, #dbeafe);--chip-border:color-mix(     in srgb,     var(--uai-feedback-info, #1550b8) 30%,     var(--uai-surface-paper, #ffffff) 70%   );--chip-fg:light-dark(     color-mix(       in srgb,       var(--uai-feedback-info, #1550b8) 85%,       var(--uai-content-primary, #242729) 15%     ),     color-mix(       in srgb,       var(--uai-feedback-info, #1550b8) 80%,       var(--uai-content-primary, #242729) 20%     )   );--chip-icon:var(--chip-fg)}.chip--success{--chip-bg:var(--uai-feedback-success-subtle, #d1fae5);--chip-border:color-mix(     in srgb,     var(--uai-feedback-success, #047857) 30%,     var(--uai-surface-paper, #ffffff) 70%   );--chip-fg:light-dark(     color-mix(       in srgb,       var(--uai-feedback-success, #047857) 65%,       var(--uai-content-primary, #242729) 35%     ),     color-mix(       in srgb,       var(--uai-feedback-success, #047857) 80%,       var(--uai-content-primary, #242729) 20%     )   );--chip-icon:var(--chip-fg)}.chip--warning{--chip-bg:var(--uai-feedback-warning-subtle, #ffedd5);--chip-border:color-mix(     in srgb,     var(--uai-feedback-warning, #ea580c) 30%,     var(--uai-surface-paper, #ffffff) 70%   );--chip-fg:light-dark(     color-mix(       in srgb,       var(--uai-feedback-warning, #ea580c) 55%,       var(--uai-content-primary, #242729) 45%     ),     color-mix(       in srgb,       var(--uai-feedback-warning, #ea580c) 80%,       var(--uai-content-primary, #242729) 20%     )   );--chip-icon:var(--chip-fg)}.chip--danger{--chip-bg:var(--uai-feedback-error-subtle, #fee2e2);--chip-border:color-mix(     in srgb,     var(--uai-feedback-error, #b91c1c) 30%,     var(--uai-surface-paper, #ffffff) 70%   );--chip-fg:light-dark(     color-mix(       in srgb,       var(--uai-feedback-error, #b91c1c) 85%,       var(--uai-content-primary, #242729) 15%     ),     color-mix(       in srgb,       var(--uai-feedback-error, #b91c1c) 80%,       var(--uai-content-primary, #242729) 20%     )   );--chip-icon:var(--chip-fg)}.chip--disabled{--chip-bg:var(--uai-action-outline-pressed, #e4e6e7);--chip-border:color-mix(     in srgb,     var(--uai-border-ring, #242729) 30%,     var(--uai-surface-paper, #ffffff) 70%   );--chip-fg:var(--uai-content-disabled, #848e94);--chip-icon:var(--uai-content-disabled, #848e94)}.chip--variant-outline{--chip-bg:transparent;--chip-border:var(--uai-border-input, #adb4b8);--chip-fg:var(--uai-content-primary, #242729);--chip-icon:var(--uai-content-primary, #242729)}.chip--variant-outline.chip--info{--chip-border:color-mix(     in srgb,     var(--uai-feedback-info, #1550b8) 30%,     var(--uai-surface-paper, #ffffff) 70%   );--chip-fg:light-dark(     color-mix(       in srgb,       var(--uai-feedback-info, #1550b8) 85%,       var(--uai-content-primary, #242729) 15%     ),     color-mix(       in srgb,       var(--uai-feedback-info, #1550b8) 80%,       var(--uai-content-primary, #242729) 20%     )   );--chip-icon:var(--chip-fg)}.chip--variant-outline.chip--success{--chip-border:color-mix(     in srgb,     var(--uai-feedback-success, #047857) 30%,     var(--uai-surface-paper, #ffffff) 70%   );--chip-fg:light-dark(     color-mix(       in srgb,       var(--uai-feedback-success, #047857) 65%,       var(--uai-content-primary, #242729) 35%     ),     color-mix(       in srgb,       var(--uai-feedback-success, #047857) 80%,       var(--uai-content-primary, #242729) 20%     )   );--chip-icon:var(--chip-fg)}.chip--variant-outline.chip--warning{--chip-border:color-mix(     in srgb,     var(--uai-feedback-warning, #ea580c) 30%,     var(--uai-surface-paper, #ffffff) 70%   );--chip-fg:light-dark(     color-mix(       in srgb,       var(--uai-feedback-warning, #ea580c) 55%,       var(--uai-content-primary, #242729) 45%     ),     color-mix(       in srgb,       var(--uai-feedback-warning, #ea580c) 80%,       var(--uai-content-primary, #242729) 20%     )   );--chip-icon:var(--chip-fg)}.chip--variant-outline.chip--danger{--chip-border:color-mix(     in srgb,     var(--uai-feedback-error, #b91c1c) 30%,     var(--uai-surface-paper, #ffffff) 70%   );--chip-fg:light-dark(     color-mix(       in srgb,       var(--uai-feedback-error, #b91c1c) 85%,       var(--uai-content-primary, #242729) 15%     ),     color-mix(       in srgb,       var(--uai-feedback-error, #b91c1c) 80%,       var(--uai-content-primary, #242729) 20%     )   );--chip-icon:var(--chip-fg)}.chip--variant-outline.chip--disabled{--chip-border:color-mix(     in srgb,     var(--uai-border-input, #adb4b8) 30%,     var(--uai-surface-paper, #ffffff) 70%   );--chip-fg:var(--uai-content-disabled, #848e94);--chip-icon:var(--uai-content-disabled, #848e94)}@media (forced-colors: active){.chip{border-color:CanvasText}}.chip--interactive{--chip-bg-hover:var(--chip-bg);--chip-bg-pressed:var(--chip-bg);--chip-image-hover:none;--chip-image-pressed:none;-webkit-appearance:none;-moz-appearance:none;appearance:none;margin:0;font:inherit;text-align:inherit;text-decoration:none;cursor:pointer;outline:none}.chip--interactive:focus-visible{outline:var(--uai-border-width-thick, 2px) solid var(--uai-border-ring, #242729);outline-offset:var(--uai-spacing-3xs, 0.125rem)}.chip--interactive.chip--info,.chip--interactive.chip--success,.chip--interactive.chip--warning,.chip--interactive.chip--danger{--chip-image-hover:linear-gradient(     var(--uai-overlay-hover, rgba(0, 0, 0, 0.08)),     var(--uai-overlay-hover, rgba(0, 0, 0, 0.08))   );--chip-image-pressed:linear-gradient(     var(--uai-overlay-pressed, rgba(0, 0, 0, 0.16)),     var(--uai-overlay-pressed, rgba(0, 0, 0, 0.16))   )}.chip--interactive.chip--system{--chip-bg-hover:var(--uai-action-primary-hover, #181a1b);--chip-bg-pressed:var(--uai-action-primary-pressed, #0a0a0a)}.chip--interactive.chip--outline,.chip--interactive.chip--variant-outline{--chip-bg-hover:var(--uai-action-outline-hover, #f2f3f3);--chip-bg-pressed:var(--uai-action-outline-pressed, #e4e6e7);--chip-image-hover:none;--chip-image-pressed:none}.chip--interactive:not(.chip--inactive):not(.chip--disabled):hover{background-color:var(--chip-bg-hover);background-image:var(--chip-image-hover)}.chip--interactive:not(.chip--inactive):not(.chip--disabled):active{background-color:var(--chip-bg-pressed);background-image:var(--chip-image-pressed)}.chip--interactive:not(.chip--inactive):not(.chip--disabled).chip--outline:hover,.chip--interactive:not(.chip--inactive):not(.chip--disabled).chip--outline:active,.chip--interactive:not(.chip--inactive):not(.chip--disabled).chip--variant-outline:hover,.chip--interactive:not(.chip--inactive):not(.chip--disabled).chip--variant-outline:active{--chip-fg:var(--uai-content-secondary, #5f676d);--chip-icon:var(--uai-content-secondary, #5f676d)}.chip--interactive.chip--inactive,.chip--interactive.chip--disabled{--chip-bg:var(--uai-action-outline-pressed, #e4e6e7);--chip-border:var(--uai-border-input, #adb4b8);--chip-fg:var(--uai-content-disabled, #848e94);--chip-icon:var(--uai-content-disabled, #848e94)}.chip--interactive.chip--inactive{cursor:not-allowed}.chip__icon{-ms-flex:none;flex:none;color:var(--chip-icon)}.chip__text{--uai-typo-color:currentColor;min-width:0;white-space:nowrap}`;

const COLORS = ['system', 'outline', 'info', 'success', 'warning', 'danger', 'disabled'];
const VARIANTS = ['filled', 'outline'];
const SIZES = ['sm', 'md'];
const UaiChipTag = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiClick = index.createEvent(this, "uaiClick");
        /** Semantic color: system, outline, info, success, warning, danger or disabled. Use for status; pair with the text; avoid arbitrary colors. The legacy default value maps to system. */
        this.color = 'system';
        /** Visual treatment: filled (soft/solid surface) or outline (transparent surface with semantic border). Use outline for lower visual weight; pair with color; avoid mixing styles arbitrarily in one table column. */
        this.variant = 'filled';
        /** Vertical density: sm (compact) or md (short). Use md when the tag stands alone or pairs with larger controls; avoid mixing sizes in the same list. */
        this.size = 'sm';
        /** Test selector on the chip. Use for automation; pair with semantic queries. Avoid styling by it. */
        this.dataTest = null;
        /**
         * If true, the chip is an action: a native button inside, with the focus ring, Enter and Space, and `uaiClick`. Use when the
         * chip leads to what it names (go to a destination, apply a filter); pair with a label that says where it goes; avoid it for
         * passive labels and for actions that need a full button.
         */
        this.clickable = false;
        /** Address the chip leads to: it renders a native link (`a`) and is an action too. Use for navigation; pair with the text; avoid it for in-page actions (use clickable). */
        this.href = null;
        /** Where the link opens, such as `_blank` for another tab. Only with href. */
        this.target = null;
        /** Relationship of the link to the page it leads to. Only with href; `noopener` is added with target `_blank` (any case). */
        this.rel = null;
        /** If true, the clickable chip (or link) is disabled: no uaiClick, no navigation, the disabled look. Only with clickable or href. */
        this.disabled = false;
        /** Accessible name of the action, when the text alone does not say where it goes. Only with clickable or href. */
        this.ariaLabel = null;
        this.handleClick = (ev) => {
            if (this.inactive) {
                ev.preventDefault();
                ev.stopPropagation();
                return;
            }
            this.uaiClick.emit(ev);
        };
    }
    /** Disabled by the prop or by the disabled color: it looks disabled, so it acts disabled (no focus, no uaiClick). */
    get inactive() {
        return this.disabled || this.resolveColor() === 'disabled';
    }
    resolveColor() {
        if (this.color === 'default')
            return 'system';
        const known = COLORS.find((candidate) => candidate === this.color);
        if (known)
            return known;
        deprecation.warnLegacyValue('uai-chip-tag', 'color', this.color, 'system');
        return 'system';
    }
    resolveVariant() {
        const known = VARIANTS.find((candidate) => candidate === this.variant);
        if (known)
            return known;
        deprecation.warnLegacyValue('uai-chip-tag', 'variant', this.variant, 'filled');
        return 'filled';
    }
    resolveSize() {
        const known = SIZES.find((candidate) => candidate === this.size);
        if (known)
            return known;
        deprecation.warnLegacyValue('uai-chip-tag', 'size', this.size, 'sm');
        return 'sm';
    }
    render() {
        const color = this.resolveColor();
        const variant = this.resolveVariant();
        const size = this.resolveSize();
        const isMd = size === 'md';
        const interactive = this.clickable || !!this.href;
        const inactive = this.inactive;
        const classes = {
            chip: true,
            [`chip--${color}`]: true,
            [`chip--variant-${variant}`]: true,
            [`chip--size-${size}`]: true,
            'chip--interactive': interactive,
            'chip--inactive': interactive && inactive,
        };
        const content = [
            this.icon && index.h("uai-icon", { class: "chip__icon", size: isMd ? 'small' : 'x-small', name: this.icon }),
            index.h("uai-typo", { class: "chip__text", tag: "span", variant: isMd ? 'body-base' : 'caption', bold: isMd ? 'medium' : undefined, margin: false, noWrap: true }, index.h("slot", null)),
        ];
        if (this.href) {
            // A link: no address while disabled (it does not navigate, and says so).
            const rel = linkRel.linkRel(this.target, this.rel);
            return (index.h(index.Host, null, index.h("a", { class: classes, part: "chip", href: inactive ? undefined : this.href, target: inactive ? undefined : this.target || undefined, rel: inactive ? undefined : rel, role: inactive ? 'link' : undefined, "aria-disabled": inactive ? 'true' : undefined, "aria-label": this.ariaLabel || undefined, "data-test": this.dataTest, onClick: this.handleClick }, content)));
        }
        if (this.clickable) {
            return (index.h(index.Host, null, index.h("button", { class: classes, part: "chip", type: "button", disabled: inactive, "aria-label": this.ariaLabel || undefined, "data-test": this.dataTest, onClick: this.handleClick }, content)));
        }
        return (index.h(index.Host, null, index.h("div", { class: classes, part: "chip", "data-test": this.dataTest }, content)));
    }
};
UaiChipTag.style = uaiChipTagCss();

exports.uai_chip_tag = UaiChipTag;
