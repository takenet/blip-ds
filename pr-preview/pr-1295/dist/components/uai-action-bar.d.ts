import type { Components, JSX } from "../types/components";

interface UaiActionBar extends Components.UaiActionBar, HTMLElement {}
export const UaiActionBar: {
    prototype: UaiActionBar;
    new (): UaiActionBar;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
