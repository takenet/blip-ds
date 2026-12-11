import type { Components, JSX } from "../types/components";

interface UaiNavTreeItem extends Components.UaiNavTreeItem, HTMLElement {}
export const UaiNavTreeItem: {
    prototype: UaiNavTreeItem;
    new (): UaiNavTreeItem;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
