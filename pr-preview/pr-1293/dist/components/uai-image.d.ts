import type { Components, JSX } from "../types/components";

interface UaiImage extends Components.UaiImage, HTMLElement {}
export const UaiImage: {
    prototype: UaiImage;
    new (): UaiImage;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
