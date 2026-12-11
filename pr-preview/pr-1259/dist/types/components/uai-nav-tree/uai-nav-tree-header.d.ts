import { FunctionalComponent } from '../../stencil-public-runtime';
/** What the header of a node (uai-nav-tree or uai-nav-tree-item) shows and how it answers. */
export interface NavTreeHeaderProps {
    level: 'tree' | 'item';
    text: string;
    secondaryText?: string;
    icon?: string;
    isOpen: boolean;
    selected: boolean;
    loading: boolean;
    disable: boolean;
    hasChildren: boolean;
    hasSubpanel: boolean;
    iconOnly: boolean;
    href?: string;
    target?: string;
    dataTest?: string;
    onActivate: (event: Event) => void;
    onKeyDown: (event: KeyboardEvent) => void;
}
/**
 * The row of a node: icon (or the loading spinner), text and secondary text, the header-content slot and the chevron
 * (⌄/⌃ when it has children, › when it opens a subpanel). With href it is a native link (Ctrl+click opens a tab).
 * As a treeitem it carries aria-expanded (with children), aria-current="page" (selected) and aria-disabled.
 */
export declare const NavTreeHeader: FunctionalComponent<NavTreeHeaderProps>;
