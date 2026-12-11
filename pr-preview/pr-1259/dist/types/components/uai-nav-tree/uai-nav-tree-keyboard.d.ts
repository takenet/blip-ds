/** The nodes of a uai-nav-tree hierarchy: the root nodes and their items, at any depth. */
export declare const NODE_SELECTOR = "uai-nav-tree, uai-nav-tree-item";
type NavNode = HTMLElement & {
    isOpen?: boolean;
    disable?: boolean;
};
/** The node that holds this one (its parent in the tree), if any. */
export declare function parentNodeOf(node: HTMLElement): NavNode | null;
/** The nodes the keyboard reaches, in reading order: the shown ones that are not disabled. */
export declare function visibleNodes(node: HTMLElement): NavNode[];
/** The first child node of this one, if it has any. */
export declare function firstChildOf(node: HTMLElement): NavNode | null;
/**
 * Moves the focus to the header of a node. Its own header, not the host: a host that delegates its focus does
 * nothing when the focus is already inside it (a child going up to its parent).
 */
export declare function focusNode(node: HTMLElement | null | undefined): void;
/**
 * WAI-ARIA tree keys: ↑/↓ move between the shown nodes, Home/End go to the first and the last, → opens a closed
 * parent or enters its first child, ← closes an open parent or goes up to its parent. Returns true when the key was
 * handled. Enter and Space (activation) stay with the node.
 */
export declare function handleTreeKey(event: KeyboardEvent, node: NavNode, hasChildren: boolean, setOpen: (open: boolean) => void): boolean;
export {};
