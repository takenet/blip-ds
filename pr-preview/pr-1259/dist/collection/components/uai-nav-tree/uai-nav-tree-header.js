import { h } from "@stencil/core";
/**
 * A node of the tree: one treeitem that owns its row and, with children, its group (role="group" with the slot), so
 * the children belong to the expandable node. The treeitem takes the focus (roving tabindex, set by syncTabStops) and
 * carries aria-expanded (with children), aria-current="page" (selected only), aria-disabled and aria-busy.
 *
 * The row: icon (or the loading spinner), text and secondary text, the header-content slot and the chevron (⌄/⌃ with
 * children, › for a subpanel). With href it is a native link, out of the tab order (the treeitem has the focus).
 */
export const NavTreeNode = (props, children) => {
    const label = props.text + (props.secondaryText ? `: ${props.secondaryText}` : '');
    const blocked = props.disable || props.loading;
    // The text is regular, and medium on the selected row (owner), on both levels.
    const marked = props.selected || Boolean(props.highlighted);
    const Tag = props.href && !blocked ? 'a' : 'div';
    const linkProps = Tag === 'a' ? { href: props.href, target: props.target, tabindex: '-1' } : {};
    // One chevron that turns when the node opens (the CSS rotates it); › for a subpanel.
    const chevron = props.hasChildren ? 'arrow-down' : props.hasSubpanel ? 'arrow-right' : null;
    const header = (h(Tag, Object.assign({}, linkProps, { ref: props.headerRef, part: "header", class: {
            header: true,
            [`header--${props.level}`]: true,
            'header--open': props.isOpen,
            'header--selected': marked,
            'header--loading': props.loading,
            'header--disable': props.disable,
            'header--icon-only': props.iconOnly,
        }, "data-test": props.dataTest, onClick: props.onActivate }), props.loading ? (h("span", { class: "header__spinner", "aria-hidden": "true" })) : (props.icon && (h("uai-icon", { class: "header__icon", size: "medium", name: props.icon, theme: "outline", "aria-hidden": "true" }))), !props.iconOnly && (h("span", { class: "header__text" }, h("uai-typo", { class: "header__title", variant: "body-base", bold: marked ? 'medium' : 'regular', tag: "span", margin: false, "no-wrap": true }, props.text), props.secondaryText && (h("uai-typo", { class: "header__subtitle", variant: "body-sm", tag: "span", margin: false, "no-wrap": true }, props.secondaryText)))), !props.iconOnly && props.hasHeaderContent && (h("span", { class: "header__content" }, h("slot", { name: "header-content" }))), !props.iconOnly && chevron && (h("uai-icon", { class: { header__chevron: true, 'header__chevron--subpanel': !props.hasChildren }, size: "small", name: chevron, "aria-hidden": "true" }))));
    return (h("div", { class: { node: true, 'node--icon-only': props.iconOnly }, role: "treeitem", "aria-label": label, "aria-expanded": props.hasChildren ? String(props.isOpen) : undefined, "aria-current": props.selected ? 'page' : undefined, "aria-disabled": blocked ? 'true' : undefined, "aria-busy": props.loading ? 'true' : undefined, onKeyDown: props.onKeyDown, onFocus: props.onFocus }, props.iconOnly ? (h("uai-tooltip", { class: "header-tooltip", position: "right-center", "tooltip-text": props.text }, header)) : (header), children));
};
