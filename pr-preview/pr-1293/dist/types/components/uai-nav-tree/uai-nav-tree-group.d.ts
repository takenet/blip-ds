import { EventEmitter } from '../../stencil-public-runtime';
import type { UaiNavTreeCollapse } from './uai-nav-tree';
/**
 * Groups uai-nav-tree nodes into one tree (the 1:1 migration of bds-nav-tree-group): coordinates collapse, emits
 * closeAll/openAll and passes iconOnly to its nodes. Use one per navigation; pair with the app's container; avoid
 * putting the container's header, footer or rail inside it.
 *
 * @slot - The uai-nav-tree nodes.
 */
export declare class UaiNavTreeGroup {
    private itemsElement?;
    private element;
    /** Interaction of the nodes: 'single' closes the others when one opens, 'multiple' keeps several open. */
    collapse?: UaiNavTreeCollapse;
    /** Only the icons show with the text in tooltips. Use in narrow rails; the app decides when. */
    iconOnly?: boolean;
    /** Accessible name of the tree. Use the name of the navigation ("Menu da solução"). */
    treeLabel?: string;
    /** When closeAll runs. */
    uaiNavTreeGroupCloseAll?: EventEmitter<void>;
    /** When openAll runs. */
    uaiNavTreeGroupOpenAll?: EventEmitter<void>;
    /** The nodes read iconOnly from the group: turning it on or off re-renders them, without remounting. */
    protected iconOnlyChanged(): void;
    componentWillRender(): void;
    /** Closes the nodes; with 'single', all but the one at actNumber. */
    closeAll(actNumber?: any): Promise<void>;
    /** Opens the nodes; with 'single', all but the one at actNumber. */
    openAll(actNumber?: any): Promise<void>;
    render(): any;
}
