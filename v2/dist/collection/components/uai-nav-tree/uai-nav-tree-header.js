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
    let tooltip;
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
        }, "data-test": props.dataTest, onClick: props.onActivate,
        // A click on a link must not leave the focus on it (the treeitem keeps it, so the arrows go on working).
        onMouseDown: (event) => {
            var _a;
            if (Tag !== 'a')
                return;
            event.preventDefault();
            (_a = event.currentTarget.closest('.node')) === null || _a === void 0 ? void 0 : _a.focus();
        } }), props.loading ? (h("uai-spinner", { class: "header__spinner", shape: "ring", color: "current", size: "extra-small", decorative: true })) : (props.icon && (h("uai-icon", { class: "header__icon", size: "medium", name: props.icon, theme: "outline", "aria-hidden": "true" }))), !props.iconOnly && (h("span", { class: "header__text", id: "text" }, h("uai-typo", { class: "header__title", variant: "body-base", bold: marked ? 'medium' : 'regular', tag: "span", margin: false, "no-wrap": true }, props.text), props.secondaryText && (h("uai-typo", { class: "header__subtitle", variant: "body-sm", tag: "span", margin: false, "no-wrap": true }, props.secondaryText)))), !props.iconOnly && props.hasHeaderContent && (h("span", { class: "header__content", id: "content" }, h("slot", { name: "header-content" }))), !props.iconOnly && chevron && (h("uai-icon", { class: { header__chevron: true, 'header__chevron--subpanel': !props.hasChildren }, size: "small", name: chevron, "aria-hidden": "true" }))));
    return (h("div", { class: { node: true, 'node--icon-only': props.iconOnly }, role: "treeitem", "aria-label": props.iconOnly ? label : undefined, "aria-labelledby": props.iconOnly ? undefined : 'text', "aria-describedby": !props.iconOnly && props.hasHeaderContent ? 'content' : undefined, "aria-expanded": props.hasChildren ? String(props.isOpen) : undefined, "aria-current": props.selected ? 'page' : undefined, "aria-disabled": blocked ? 'true' : undefined, "aria-busy": props.loading ? 'true' : undefined, onKeyDown: props.onKeyDown, onFocus: (event) => {
            props.onFocus();
            // Only the icon: the keyboard shows the text too (the tooltip opens on its own trigger's focus, not on the treeitem's).
            if (props.iconOnly && event.currentTarget.matches(':focus-visible'))
                void (tooltip === null || tooltip === void 0 ? void 0 : tooltip.visible());
        }, onBlur: () => {
            var _a;
            (_a = props.onBlur) === null || _a === void 0 ? void 0 : _a.call(props);
            if (props.iconOnly)
                void (tooltip === null || tooltip === void 0 ? void 0 : tooltip.invisible());
        } }, props.iconOnly ? (h("uai-tooltip", { class: "header-tooltip", position: "right-center", "tooltip-text": props.text, ref: (element) => (tooltip = element) }, header)) : (header), children));
};
