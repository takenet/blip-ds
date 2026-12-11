import type { Components, JSX } from "../types/components";

interface UaiNavTree extends Components.UaiNavTree, HTMLElement {}
export const UaiNavTree: {
    prototype: UaiNavTree;
    new (): UaiNavTree;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
