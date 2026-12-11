import { h } from "@stencil/core";
/**
 * The row of a node: icon (or the loading spinner), text and secondary text, the header-content slot and the chevron
 * (⌄/⌃ when it has children, › when it opens a subpanel). With href it is a native link (Ctrl+click opens a tab).
 * As a treeitem it carries aria-expanded (with children), aria-current="page" (selected) and aria-disabled.
 */
export const NavTreeHeader = (props) => {
    const strong = props.selected || props.isOpen;
    const label = props.text + (props.secondaryText ? `: ${props.secondaryText}` : '');
    const blocked = props.disable || props.loading;
    const Tag = props.href && !blocked ? 'a' : 'div';
    const linkProps = Tag === 'a' ? { href: props.href, target: props.target } : {};
    const chevron = props.hasChildren
        ? props.isOpen
            ? 'arrow-up'
            : 'arrow-down'
        : props.hasSubpanel
            ? 'arrow-right'
            : null;
    const header = (h(Tag, Object.assign({}, linkProps, { part: "header", class: {
            header: true,
            [`header--${props.level}`]: true,
            'header--open': props.isOpen,
            'header--selected': props.selected,
            'header--loading': props.loading,
            'header--disable': props.disable,
            'header--icon-only': props.iconOnly,
        }, role: "treeitem", tabindex: props.disable ? '-1' : '0', "aria-label": label, "aria-expanded": props.hasChildren ? String(props.isOpen) : undefined, "aria-current": props.selected ? 'page' : undefined, "aria-disabled": blocked ? 'true' : undefined, "aria-busy": props.loading ? 'true' : undefined, "data-test": props.dataTest, onClick: props.onActivate, onKeyDown: props.onKeyDown }), props.loading ? (h("span", { class: "header__spinner", "aria-hidden": "true" })) : (props.icon && (h("uai-icon", { class: "header__icon", size: "small", name: props.icon, theme: strong ? 'solid' : 'outline' }))), !props.iconOnly && (h("span", { class: "header__text" }, h("uai-typo", { class: "header__title", variant: "body-base", bold: strong ? 'semibold' : 'medium', tag: "span", margin: false, "no-wrap": true }, props.text), props.secondaryText && (h("uai-typo", { class: "header__subtitle", variant: "body-sm", tag: "span", margin: false, "no-wrap": true }, props.secondaryText)))), !props.iconOnly && (h("span", { class: "header__content" }, h("slot", { name: "header-content" }))), !props.iconOnly && chevron && (h("uai-icon", { class: "header__chevron", size: "small", name: chevron, "aria-hidden": "true" }))));
    // Only the icon shows: the text is its aria-label and its tooltip.
    return props.iconOnly ? (h("uai-tooltip", { class: "header-tooltip", position: "right-center", "tooltip-text": props.text }, header)) : (header);
};
