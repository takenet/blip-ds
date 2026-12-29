'use strict';

var index = require('./index-JW9Yq-qX.js');

/**
 * A node of the tree: one treeitem that owns its row and, with children, its group (role="group" with the slot), so
 * the children belong to the expandable node. The treeitem takes the focus (roving tabindex, set by syncTabStops) and
 * carries aria-expanded (with children), aria-current="page" (selected only), aria-disabled and aria-busy.
 *
 * The row: icon (or the loading spinner), text and secondary text, the header-content slot and the chevron (⌄/⌃ with
 * children, › for a subpanel). With href it is a native link, out of the tab order (the treeitem has the focus).
 */
const NavTreeNode = (props, children) => {
    const label = props.text + (props.secondaryText ? `: ${props.secondaryText}` : '');
    let tooltip;
    const blocked = props.disable || props.loading;
    // The text is regular, and medium on the selected row (owner), on both levels.
    const marked = props.selected || Boolean(props.highlighted);
    const Tag = props.href && !blocked ? 'a' : 'div';
    const linkProps = Tag === 'a' ? { href: props.href, target: props.target, tabindex: '-1' } : {};
    // One chevron that turns when the node opens (the CSS rotates it); › for a subpanel.
    const chevron = props.hasChildren ? 'arrow-down' : props.hasSubpanel ? 'arrow-right' : null;
    const header = (index.h(Tag, Object.assign({}, linkProps, { ref: props.headerRef, part: "header", class: {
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
        } }), props.loading ? (index.h("uai-spinner", { class: "header__spinner", shape: "ring", color: "current", size: "extra-small", decorative: true })) : (props.icon && (index.h("uai-icon", { class: "header__icon", size: "medium", name: props.icon, theme: "outline", "aria-hidden": "true" }))), !props.iconOnly && (index.h("span", { class: "header__text", id: "text" }, index.h("uai-typo", { class: "header__title", variant: "body-base", bold: marked ? 'medium' : 'regular', tag: "span", margin: false, "no-wrap": true }, props.text), props.secondaryText && (index.h("uai-typo", { class: "header__subtitle", variant: "body-sm", tag: "span", margin: false, "no-wrap": true }, props.secondaryText)))), !props.iconOnly && props.hasHeaderContent && (index.h("span", { class: "header__content", id: "content" }, index.h("slot", { name: "header-content" }))), !props.iconOnly && chevron && (index.h("uai-icon", { class: { header__chevron: true, 'header__chevron--subpanel': !props.hasChildren }, size: "small", name: chevron, "aria-hidden": "true" }))));
    return (index.h("div", { class: { node: true, 'node--icon-only': props.iconOnly }, role: "treeitem", "aria-label": props.iconOnly ? label : undefined, "aria-labelledby": props.iconOnly ? undefined : 'text', "aria-describedby": !props.iconOnly && props.hasHeaderContent ? 'content' : undefined, "aria-expanded": props.hasChildren ? String(props.isOpen) : undefined, "aria-current": props.selected ? 'page' : undefined, "aria-disabled": blocked ? 'true' : undefined, "aria-busy": props.loading ? 'true' : undefined, onKeyDown: props.onKeyDown, onFocus: (event) => {
            props.onFocus();
            // Only the icon: the keyboard shows the text too (the tooltip opens on its own trigger's focus, not on the treeitem's).
            if (props.iconOnly && event.currentTarget.matches(':focus-visible'))
                void (tooltip === null || tooltip === void 0 ? void 0 : tooltip.visible());
        }, onBlur: () => {
            var _a;
            (_a = props.onBlur) === null || _a === void 0 ? void 0 : _a.call(props);
            if (props.iconOnly)
                void (tooltip === null || tooltip === void 0 ? void 0 : tooltip.invisible());
        } }, props.iconOnly ? (index.h("uai-tooltip", { class: "header-tooltip", position: "right-center", "tooltip-text": props.text, ref: (element) => (tooltip = element) }, header)) : (header), children));
};

/**
 * The nodes of a uai-nav-tree hierarchy: the root nodes and their items, at any depth, under their registered names. The
 * compiler only rewrites literal selectors (see scopeTags); this one is built here, so an app that scopes the tags
 * (`<prefix>-uai-nav-tree`) still finds the nodes, and the roving tabindex and the arrows work.
 */
const nodeSelector = () => `${index.transformTag('uai-nav-tree')}, ${index.transformTag('uai-nav-tree-item')}`;
/** The element of a node that is the treeitem: it takes the focus (one tab stop per tree, roving tabindex). */
const itemOf = (node) => { var _a, _b; return (_b = (_a = node === null || node === void 0 ? void 0 : node.shadowRoot) === null || _a === void 0 ? void 0 : _a.querySelector('.node')) !== null && _b !== void 0 ? _b : null; };
/** The tree a node belongs to: its uai-nav-tree-group, or its outermost uai-nav-tree when there is no group. */
function treeRootOf(node) {
    const group = node.closest(index.transformTag('uai-nav-tree-group'));
    if (group)
        return group;
    let root = node;
    let parent = parentNodeOf(root);
    while (parent) {
        root = parent;
        parent = parentNodeOf(root);
    }
    return root;
}
/** The node that holds this one (its parent in the tree), if any. */
function parentNodeOf(node) {
    var _a, _b;
    return (_b = (_a = node.parentElement) === null || _a === void 0 ? void 0 : _a.closest(nodeSelector())) !== null && _b !== void 0 ? _b : null;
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
/** Every node of the tree, the root included when there is no group. */
function nodesOf(root) {
    const selector = nodeSelector();
    const inside = Array.from(root.querySelectorAll(selector));
    return root.matches(selector) ? [root, ...inside] : inside;
}
/** The nodes the keyboard reaches, in reading order: the shown ones that are not disabled. */
function visibleNodes(node) {
    return nodesOf(treeRootOf(node)).filter((item) => isShown(item) && !item.disable);
}
/** The first child the keyboard reaches (shown and not disabled), if any. */
function firstChildOf(node) {
    var _a;
    return (_a = visibleNodes(node).find((item) => parentNodeOf(item) === node)) !== null && _a !== void 0 ? _a : null;
}
/**
 * The one tab stop of a tree (roving tabindex): the selected node when it is reachable, else the node that had the
 * focus last, else the first reachable node. Every other treeitem gets tabindex -1.
 */
function syncTabStops(anyNode, preferred) {
    var _a;
    const root = treeRootOf(anyNode);
    const nodes = nodesOf(root);
    const reachable = visibleNodes(anyNode);
    const current = nodes.find((node) => { var _a; return ((_a = itemOf(node)) === null || _a === void 0 ? void 0 : _a.getAttribute('tabindex')) === '0'; });
    const stop = (preferred && reachable.includes(preferred) && preferred) ||
        reachable.find((node) => node.selected) ||
        (current && reachable.includes(current) && current) ||
        reachable[0];
    for (const node of nodes)
        (_a = itemOf(node)) === null || _a === void 0 ? void 0 : _a.setAttribute('tabindex', node === stop ? '0' : '-1');
}
/** Moves the focus (and the tab stop) to a node; never to a disabled or hidden one. */
function focusNode(node) {
    var _a;
    if (!node || !visibleNodes(node).includes(node))
        return;
    syncTabStops(node, node);
    (_a = itemOf(node)) === null || _a === void 0 ? void 0 : _a.focus();
}
/**
 * WAI-ARIA tree keys: ↑/↓ move between the reachable nodes, Home/End go to the first and the last, → opens a closed
 * parent (not while it loads) or enters its first reachable child, ← closes an open parent or goes up to its parent.
 * Returns true when the key was handled. Enter and Space (activation) stay with the node.
 */
function handleTreeKey(event, node, hasChildren, loading, setOpen) {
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
            if (!node.isOpen) {
                // Loading: the node does not open by the keyboard either (it is aria-disabled while it loads).
                if (!loading)
                    setOpen(true);
            }
            else
                focusNode(firstChildOf(node));
            return true;
        case 'ArrowLeft':
            if (hasChildren && node.isOpen && !loading) {
                setOpen(false);
                return true;
            }
            focusNode(parentNodeOf(node));
            return true;
        default:
            return false;
    }
}
/** The person asked for less motion: the opening does not animate (and nothing waits for it). */
const prefersReducedMotion = () => { var _a; return typeof window !== 'undefined' && Boolean((_a = window.matchMedia) === null || _a === void 0 ? void 0 : _a.call(window, '(prefers-reduced-motion: reduce)').matches); };
const scheduled = new WeakSet();
/**
 * syncTabStops once per tree in a microtask: every node asks after its render, and the tree is walked once (not once
 * per node, which costs O(n²) on the first render).
 */
function scheduleTabStops(node) {
    const root = treeRootOf(node);
    if (scheduled.has(root))
        return;
    scheduled.add(root);
    queueMicrotask(() => {
        scheduled.delete(root);
        syncTabStops(node);
    });
}
/** Watches a node's own children: items and the header-content slot that come or go after it loaded. */
function watchChildren(node, changed) {
    if (typeof MutationObserver === 'undefined')
        return undefined;
    const observer = new MutationObserver(changed);
    // The node's own children (items and the header-content) coming and going.
    observer.observe(node, { childList: true });
    return observer;
}

exports.NavTreeNode = NavTreeNode;
exports.handleTreeKey = handleTreeKey;
exports.prefersReducedMotion = prefersReducedMotion;
exports.scheduleTabStops = scheduleTabStops;
exports.syncTabStops = syncTabStops;
exports.watchChildren = watchChildren;
