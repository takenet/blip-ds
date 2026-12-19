import type { Components, JSX } from "../types/components";

interface UaiNavTreeGroup extends Components.UaiNavTreeGroup, HTMLElement {}
export const UaiNavTreeGroup: {
    prototype: UaiNavTreeGroup;
    new (): UaiNavTreeGroup;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
