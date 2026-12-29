import type { Components, JSX } from "../types/components";

interface UaiUpload extends Components.UaiUpload, HTMLElement {}
export const UaiUpload: {
    prototype: UaiUpload;
    new (): UaiUpload;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
