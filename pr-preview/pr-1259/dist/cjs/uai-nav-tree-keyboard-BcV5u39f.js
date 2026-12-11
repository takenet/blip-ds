'use strict';

var index = require('./index-JW9Yq-qX.js');

/**
 * The row of a node: icon (or the loading spinner), text and secondary text, the header-content slot and the chevron
 * (⌄/⌃ when it has children, › when it opens a subpanel). With href it is a native link (Ctrl+click opens a tab).
 * As a treeitem it carries aria-expanded (with children), aria-current="page" (selected) and aria-disabled.
 */
const NavTreeHeader = (props) => {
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
    const header = (index.h(Tag, Object.assign({}, linkProps, { part: "header", class: {
            header: true,
            [`header--${props.level}`]: true,
            'header--open': props.isOpen,
            'header--selected': props.selected,
            'header--loading': props.loading,
            'header--disable': props.disable,
            'header--icon-only': props.iconOnly,
        }, role: "treeitem", tabindex: props.disable ? '-1' : '0', "aria-label": label, "aria-expanded": props.hasChildren ? String(props.isOpen) : undefined, "aria-current": props.selected ? 'page' : undefined, "aria-disabled": blocked ? 'true' : undefined, "aria-busy": props.loading ? 'true' : undefined, "data-test": props.dataTest, onClick: props.onActivate, onKeyDown: props.onKeyDown }), props.loading ? (index.h("span", { class: "header__spinner", "aria-hidden": "true" })) : (props.icon && (index.h("uai-icon", { class: "header__icon", size: "small", name: props.icon, theme: strong ? 'solid' : 'outline' }))), !props.iconOnly && (index.h("span", { class: "header__text" }, index.h("uai-typo", { class: "header__title", variant: "body-base", bold: strong ? 'semibold' : 'medium', tag: "span", margin: false, "no-wrap": true }, props.text), props.secondaryText && (index.h("uai-typo", { class: "header__subtitle", variant: "body-sm", tag: "span", margin: false, "no-wrap": true }, props.secondaryText)))), !props.iconOnly && (index.h("span", { class: "header__content" }, index.h("slot", { name: "header-content" }))), !props.iconOnly && chevron && (index.h("uai-icon", { class: "header__chevron", size: "small", name: chevron, "aria-hidden": "true" }))));
    // Only the icon shows: the text is its aria-label and its tooltip.
    return props.iconOnly ? (index.h("uai-tooltip", { class: "header-tooltip", position: "right-center", "tooltip-text": props.text }, header)) : (header);
};

/** The nodes of a uai-nav-tree hierarchy: the root nodes and their items, at any depth. */
const NODE_SELECTOR = 'uai-nav-tree, uai-nav-tree-item';
/** The tree a node belongs to: its uai-nav-tree-group, or its outermost uai-nav-tree when there is no group. */
function treeRootOf(node) {
    var _a, _b, _c;
    const group = node.closest(`${index.transformTag("uai-nav-tree-group")}`);
    if (group)
        return group;
    let root = node;
    let parent = (_a = root.parentElement) === null || _a === void 0 ? void 0 : _a.closest(NODE_SELECTOR);
    while (parent) {
        root = parent;
        parent = (_b = root.parentElement) === null || _b === void 0 ? void 0 : _b.closest(NODE_SELECTOR);
    }
    return (_c = root.parentElement) !== null && _c !== void 0 ? _c : root;
}
/** The node that holds this one (its parent in the tree), if any. */
function parentNodeOf(node) {
    var _a, _b;
    return (_b = (_a = node.parentElement) === null || _a === void 0 ? void 0 : _a.closest(NODE_SELECTOR)) !== null && _b !== void 0 ? _b : null;
}
/** A node is shown when every node above it is open. */
function isShown(node) {
    let parent = parentNodeOf(node);
    while (parent) {
        if (!parent.isOpen)
            return false;
        parent = parentNodeOf(parent);
    }
    return true;
}
/** The nodes the keyboard reaches, in reading order: the shown ones that are not disabled. */
function visibleNodes(node) {
    return Array.from(treeRootOf(node).querySelectorAll(NODE_SELECTOR)).filter((item) => isShown(item) && !item.disable);
}
/** The first child node of this one, if it has any. */
function firstChildOf(node) {
    var _a;
    return (_a = Array.from(node.children).find((child) => child.matches('uai-nav-tree-item'))) !== null && _a !== void 0 ? _a : null;
}
/**
 * Moves the focus to the header of a node. Its own header, not the host: a host that delegates its focus does
 * nothing when the focus is already inside it (a child going up to its parent).
 */
function focusNode(node) {
    var _a, _b;
    const header = (_a = node === null || node === void 0 ? void 0 : node.shadowRoot) === null || _a === void 0 ? void 0 : _a.querySelector('.header');
    (_b = (header !== null && header !== void 0 ? header : node)) === null || _b === void 0 ? void 0 : _b.focus();
}
/**
 * WAI-ARIA tree keys: ↑/↓ move between the shown nodes, Home/End go to the first and the last, → opens a closed
 * parent or enters its first child, ← closes an open parent or goes up to its parent. Returns true when the key was
 * handled. Enter and Space (activation) stay with the node.
 */
function handleTreeKey(event, node, hasChildren, setOpen) {
    const nodes = visibleNodes(node);
    const index = nodes.indexOf(node);
    switch (event.key) {
        case 'ArrowDown':
            focusNode(nodes[index + 1]);
            return true;
        case 'ArrowUp':
            focusNode(nodes[index - 1]);
            return true;
        case 'Home':
            focusNode(nodes[0]);
            return true;
        case 'End':
            focusNode(nodes[nodes.length - 1]);
            return true;
        case 'ArrowRight':
            if (!hasChildren)
                return false;
            if (!node.isOpen)
                setOpen(true);
            else
                focusNode(firstChildOf(node));
            return true;
        case 'ArrowLeft':
            if (hasChildren && node.isOpen) {
                setOpen(false);
                return true;
            }
            focusNode(parentNodeOf(node));
            return true;
        default:
            return false;
    }
}

exports.NavTreeHeader = NavTreeHeader;
exports.handleTreeKey = handleTreeKey;
