import { FunctionalComponent } from '../../stencil-public-runtime';
/** What a node (uai-nav-tree or uai-nav-tree-item) shows and how it answers. */
export interface NavTreeNodeProps {
    level: 'tree' | 'item';
    text: string;
    secondaryText?: string;
    icon?: string;
    isOpen: boolean;
    /** The current page (aria-current="page" and the selected look). */
    selected: boolean;
    /** The legacy highlight of bds-nav-tree-item: a leaf with isOpen looks selected, but it is not the current page. */
    highlighted?: boolean;
    loading: boolean;
    disable: boolean;
    hasChildren: boolean;
    hasSubpanel: boolean;
    iconOnly: boolean;
    /** Something in the header-content slot; empty, the slot takes no space (the text's gap to the chevron stays spacing/sm). */
    hasHeaderContent?: boolean;
    href?: string;
    target?: string;
    dataTest?: string;
    onActivate: (event: Event) => void;
    onKeyDown: (event: KeyboardEvent) => void;
    onFocus: () => void;
    onBlur?: () => void;
    /** The header, to follow the link with Enter. */
    headerRef?: (element: HTMLElement) => void;
}
/**
 * A node of the tree: one treeitem that owns its row and, with children, its group (role="group" with the slot), so
 * the children belong to the expandable node. The treeitem takes the focus (roving tabindex, set by syncTabStops) and
 * carries aria-expanded (with children), aria-current="page" (selected only), aria-disabled and aria-busy.
 *
 * The row: icon (or the loading spinner), text and secondary text, the header-content slot and the chevron (⌄/⌃ with
 * children, › for a subpanel). With href it is a native link, out of the tab order (the treeitem has the focus).
 */
export declare const NavTreeNode: FunctionalComponent<NavTreeNodeProps>;
