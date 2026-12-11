/** The nodes of a uai-nav-tree hierarchy: the root nodes and their items, at any depth. */
export const NODE_SELECTOR = 'uai-nav-tree, uai-nav-tree-item';

type NavNode = HTMLElement & { isOpen?: boolean; disable?: boolean };

/** The tree a node belongs to: its uai-nav-tree-group, or its outermost uai-nav-tree when there is no group. */
function treeRootOf(node: HTMLElement): HTMLElement {
  const group = node.closest('uai-nav-tree-group');
  if (group) return group as HTMLElement;
  let root: HTMLElement = node;
  let parent = root.parentElement?.closest(NODE_SELECTOR) as HTMLElement | null;
  while (parent) {
    root = parent;
    parent = root.parentElement?.closest(NODE_SELECTOR) as HTMLElement | null;
  }
  return root.parentElement ?? root;
}

/** The node that holds this one (its parent in the tree), if any. */
export function parentNodeOf(node: HTMLElement): NavNode | null {
  return (node.parentElement?.closest(NODE_SELECTOR) as NavNode | null) ?? null;
}

/** A node is shown when every node above it is open. */
function isShown(node: HTMLElement): boolean {
  let parent = parentNodeOf(node);
  while (parent) {
    if (!parent.isOpen) return false;
    parent = parentNodeOf(parent);
  }
  return true;
}

/** The nodes the keyboard reaches, in reading order: the shown ones that are not disabled. */
export function visibleNodes(node: HTMLElement): NavNode[] {
  return Array.from(treeRootOf(node).querySelectorAll<NavNode>(NODE_SELECTOR)).filter(
    (item) => isShown(item) && !item.disable,
  );
}

/** The first child node of this one, if it has any. */
export function firstChildOf(node: HTMLElement): NavNode | null {
  return (Array.from(node.children).find((child) => child.matches('uai-nav-tree-item')) as NavNode) ?? null;
}

/**
 * Moves the focus to the header of a node. Its own header, not the host: a host that delegates its focus does
 * nothing when the focus is already inside it (a child going up to its parent).
 */
export function focusNode(node: HTMLElement | null | undefined): void {
  const header = node?.shadowRoot?.querySelector<HTMLElement>('.header');
  (header ?? node)?.focus();
}

/**
 * WAI-ARIA tree keys: ↑/↓ move between the shown nodes, Home/End go to the first and the last, → opens a closed
 * parent or enters its first child, ← closes an open parent or goes up to its parent. Returns true when the key was
 * handled. Enter and Space (activation) stay with the node.
 */
export function handleTreeKey(
  event: KeyboardEvent,
  node: NavNode,
  hasChildren: boolean,
  setOpen: (open: boolean) => void,
): boolean {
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
      if (!hasChildren) return false;
      if (!node.isOpen) setOpen(true);
      else focusNode(firstChildOf(node));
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
