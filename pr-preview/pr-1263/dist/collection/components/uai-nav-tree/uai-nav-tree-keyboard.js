import { transformTag } from "@stencil/core";
/**
 * The nodes of a uai-nav-tree hierarchy: the root nodes and their items, at any depth, under their registered names. The
 * compiler only rewrites literal selectors (see scopeTags); this one is built here, so an app that scopes the tags (the
 * Blip Solutions MFE: `<prefix>-uai-nav-tree`) still finds the nodes, and the roving tabindex and the arrows work.
 */
export const nodeSelector = () => `${transformTag('uai-nav-tree')}, ${transformTag('uai-nav-tree-item')}`;
/** The element of a node that is the treeitem: it takes the focus (one tab stop per tree, roving tabindex). */
export const itemOf = (node) => { var _a, _b; return (_b = (_a = node === null || node === void 0 ? void 0 : node.shadowRoot) === null || _a === void 0 ? void 0 : _a.querySelector('.node')) !== null && _b !== void 0 ? _b : null; };
/** The tree a node belongs to: its uai-nav-tree-group, or its outermost uai-nav-tree when there is no group. */
export function treeRootOf(node) {
    const group = node.closest(transformTag('uai-nav-tree-group'));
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
export function parentNodeOf(node) {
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
export function visibleNodes(node) {
    return nodesOf(treeRootOf(node)).filter((item) => isShown(item) && !item.disable);
}
/** The first child the keyboard reaches (shown and not disabled), if any. */
export function firstChildOf(node) {
    var _a;
    return (_a = visibleNodes(node).find((item) => parentNodeOf(item) === node)) !== null && _a !== void 0 ? _a : null;
}
/**
 * The one tab stop of a tree (roving tabindex): the selected node when it is reachable, else the node that had the
 * focus last, else the first reachable node. Every other treeitem gets tabindex -1.
 */
export function syncTabStops(anyNode, preferred) {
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
export function focusNode(node) {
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
export function handleTreeKey(event, node, hasChildren, loading, setOpen) {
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
export const prefersReducedMotion = () => { var _a; return typeof window !== 'undefined' && Boolean((_a = window.matchMedia) === null || _a === void 0 ? void 0 : _a.call(window, '(prefers-reduced-motion: reduce)').matches); };
const scheduled = new WeakSet();
/**
 * syncTabStops once per tree in a microtask: every node asks after its render, and the tree is walked once (not once
 * per node, which costs O(n²) on the first render).
 */
export function scheduleTabStops(node) {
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
export function watchChildren(node, changed) {
    if (typeof MutationObserver === 'undefined')
        return undefined;
    const observer = new MutationObserver(changed);
    // The node's own children (items and the header-content) coming and going.
    observer.observe(node, { childList: true });
    return observer;
}
