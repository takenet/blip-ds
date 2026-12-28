import type { Components, JSX } from "../types/components";

interface UaiDialog extends Components.UaiDialog, HTMLElement {}
export const UaiDialog: {
    prototype: UaiDialog;
    new (): UaiDialog;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
