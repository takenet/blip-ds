import type { Components, JSX } from "../types/components";

interface UaiSlider extends Components.UaiSlider, HTMLElement {}
export const UaiSlider: {
    prototype: UaiSlider;
    new (): UaiSlider;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
