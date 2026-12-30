import { EventEmitter } from '../../stencil-public-runtime';
import type { UaiNavTreeCollapse } from './uai-nav-tree';
/**
 * A node inside a uai-nav-tree (the 1:1 migration of bds-nav-tree-item), indented with a guide line (border-width/default, border/default) aligned with
 * the parent's icon. It can hold its own uai-nav-tree-item children. Use for the pages of a section; pair with
 * selected and href for the current page; avoid it outside a uai-nav-tree.
 *
 * @slot - The nested uai-nav-tree-item children.
 * @slot header-content - Content at the end of the row, before the chevron (a uai-badge with a count).
 * @part header - The row (a link with href).
 */
export declare class UaiNavTreeItem {
    private navTreeParent?;
    private itensElement?;
    private element;
    navTreeChild: boolean;
    /** Kept from bds-nav-tree-item: how the children of this item close each other ('single' closes the siblings). */
    collapse?: UaiNavTreeCollapse;
    /** UAI icon name before the text. Use sparingly in items; avoid icons that repeat the text. */
    icon?: string;
    /** Text of the item. Use a short label. */
    text: string;
    /** Supporting text below the text. */
    secondaryText?: string;
    /** Whether the item is open (its children shown) or, without children, highlighted as in bds-nav-tree-item. */
    isOpen?: boolean;
    /** Loading state: a spinner in place of the icon, and clicks are ignored. */
    loading?: boolean;
    /** Disabled state: dimmed, not focusable, clicks and keys ignored. */
    disable?: boolean;
    /** Data test is the prop to specifically test the component action object. */
    dataTest?: string;
    /** Marks the item as the current page (aria-current="page", the selected look). */
    selected?: boolean;
    /** Address of the page: the row is a native link (Ctrl+click opens a tab). Pair with target. */
    href?: string;
    /** Target of the link (with href). */
    target?: string;
    /** Only the icon shows, with the text in a tooltip. Use with icon, in narrow rails. */
    iconOnly?: boolean;
    /** A › chevron at the end, for an item that opens a subpanel. Avoid it with children. */
    hasSubpanel?: boolean;
    /** When the item opens or closes (or, without children, is highlighted). */
    uaiToogleChange: EventEmitter<{
        value?: boolean;
        element: HTMLElement;
    }>;
    /** Opens or closes the item. */
    toggle(): Promise<void>;
    /** The children finished opening: nothing is clipped any more (with reduced motion, at once). */
    settled: boolean;
    protected isOpenChanged(value?: boolean): void;
    componentWillLoad(): void;
    componentWillRender(): void;
    private get compact();
    private handler;
    private headerEl?;
    private handleKeyDown;
    componentDidRender(): void;
    private observer?;
    /**
     * Children or a header-content that arrive later (a section that loads): the node and its items re-render. Created
     * on every connection (a node moved in the DOM, as React reordering a keyed list, comes back watched).
     */
    connectedCallback(): void;
    disconnectedCallback(): void;
    /** Where the item is among its sibling items (single, first, middle or last): the piece of guide line it draws. */
    private get guide();
    render(): any;
}
