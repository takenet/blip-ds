import type { Components, JSX } from "../types/components";

interface UaiSpinner extends Components.UaiSpinner, HTMLElement {}
export const UaiSpinner: {
    prototype: UaiSpinner;
    new (): UaiSpinner;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
