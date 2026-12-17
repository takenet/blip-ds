/**
 * The nodes of a uai-nav-tree hierarchy: the root nodes and their items, at any depth, under their registered names. The
 * compiler only rewrites literal selectors (see scopeTags); this one is built here, so an app that scopes the tags (the
 * Blip Solutions MFE: `<prefix>-uai-nav-tree`) still finds the nodes, and the roving tabindex and the arrows work.
 */
export declare const nodeSelector: () => string;
type NavNode = HTMLElement & {
    isOpen?: boolean;
    disable?: boolean;
    selected?: boolean;
};
/** The element of a node that is the treeitem: it takes the focus (one tab stop per tree, roving tabindex). */
export declare const itemOf: (node: HTMLElement | null | undefined) => HTMLElement | null;
/** The tree a node belongs to: its uai-nav-tree-group, or its outermost uai-nav-tree when there is no group. */
export declare function treeRootOf(node: HTMLElement): HTMLElement;
/** The node that holds this one (its parent in the tree), if any. */
export declare function parentNodeOf(node: HTMLElement): NavNode | null;
/** The nodes the keyboard reaches, in reading order: the shown ones that are not disabled. */
export declare function visibleNodes(node: HTMLElement): NavNode[];
/** The first child the keyboard reaches (shown and not disabled), if any. */
export declare function firstChildOf(node: HTMLElement): NavNode | null;
/**
 * The one tab stop of a tree (roving tabindex): the selected node when it is reachable, else the node that had the
 * focus last, else the first reachable node. Every other treeitem gets tabindex -1.
 */
export declare function syncTabStops(anyNode: HTMLElement, preferred?: HTMLElement): void;
/** Moves the focus (and the tab stop) to a node; never to a disabled or hidden one. */
export declare function focusNode(node: HTMLElement | null | undefined): void;
/**
 * WAI-ARIA tree keys: ↑/↓ move between the reachable nodes, Home/End go to the first and the last, → opens a closed
 * parent (not while it loads) or enters its first reachable child, ← closes an open parent or goes up to its parent.
 * Returns true when the key was handled. Enter and Space (activation) stay with the node.
 */
export declare function handleTreeKey(event: KeyboardEvent, node: NavNode, hasChildren: boolean, loading: boolean, setOpen: (open: boolean) => void): boolean;
/** The person asked for less motion: the opening does not animate (and nothing waits for it). */
export declare const prefersReducedMotion: () => boolean;
/**
 * syncTabStops once per tree in a microtask: every node asks after its render, and the tree is walked once (not once
 * per node, which costs O(n²) on the first render).
 */
export declare function scheduleTabStops(node: HTMLElement): void;
/** Watches a node's own children: items and the header-content slot that come or go after it loaded. */
export declare function watchChildren(node: HTMLElement, changed: () => void): MutationObserver | undefined;
export {};
