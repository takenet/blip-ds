import { EventEmitter } from '../../stencil-public-runtime';
export type UaiNavTreeCollapse = 'single' | 'multiple';
/**
 * Root node of a navigation tree (the 1:1 migration of bds-nav-tree): icon, text and secondary text, the
 * header-content slot (a uai-badge, for instance) and, inside, its uai-nav-tree-item children, shown while it is open.
 * Use it inside a uai-nav-tree-group; pair the container (side menu, docs index, side panel) on the app side; avoid
 * putting the container's header, footer or rail inside it.
 *
 * Keyboard (WAI-ARIA tree): ↑/↓ move between the shown nodes, → opens or enters, ← closes or goes up, Enter and
 * Space activate.
 *
 * @slot - The uai-nav-tree-item children.
 * @slot header-content - Content at the end of the row, before the chevron (a uai-badge with a count).
 * @part header - The row (a link with href).
 */
export declare class UaiNavTree {
    private itemsGroup?;
    private element;
    navTreeChild: boolean;
    numberElement?: number;
    /** Kept from bds-nav-tree: how the group closes the others. Use collapse on uai-nav-tree-group; avoid relying on it here. */
    collapse?: UaiNavTreeCollapse;
    /** Whether the node is open (its children shown). Use to open it from the start; pair with uaiToogleChange. Avoid it on nodes without children. */
    isOpen?: boolean;
    /** UAI icon name before the text (outline in every state, as in the Figma). Use to identify the section; avoid icons that repeat the text. */
    icon?: string;
    /** Text of the node. Use a short label; pair with secondaryText for details. */
    text: string;
    /** Supporting text below the text. Use for a short detail; avoid long sentences. */
    secondaryText?: string;
    /** Data test is the prop to specifically test the component action object. */
    dataTest?: string;
    /** Loading state: a spinner in place of the icon, and clicks are ignored. Use while the node's content loads. */
    loading?: boolean;
    /** Disabled state: dimmed, not focusable, clicks and keys ignored. Use for sections the user cannot reach. */
    disable?: boolean;
    /** Marks the node as the current page (aria-current="page", the selected look). Use on the node of the page being shown. */
    selected?: boolean;
    /** Address of the page: the row is a native link (Ctrl+click opens a tab). Pair with target; avoid it on parents with children. */
    href?: string;
    /** Target of the link (with href). Use '_blank' for external pages. */
    target?: string;
    /** Only the icon shows, with the text in a tooltip and the aria-label. Use in narrow rails; pair with icon. */
    iconOnly?: boolean;
    /** A › chevron at the end, for a node that opens a subpanel. Use on nodes without children; avoid it with children. */
    hasSubpanel?: boolean;
    /** When the node opens or closes. */
    uaiToogleChange: EventEmitter<{
        value?: boolean;
        element: HTMLElement;
    }>;
    /** Opens or closes the node (not while disabled). */
    toggle(): Promise<void>;
    /** The position of the node in its group (the group calls it). */
    reciveNumber(number: any): Promise<void>;
    /** Opens the node. */
    open(): Promise<void>;
    /** Closes the node. */
    close(): Promise<void>;
    /** The children finished opening: nothing is clipped any more (with reduced motion, at once). */
    settled: boolean;
    protected isOpenChanged(value?: boolean): void;
    componentWillLoad(): void;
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
    render(): any;
}
