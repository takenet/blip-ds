import type { Components, JSX } from "../types/components";

interface UaiAccordion extends Components.UaiAccordion, HTMLElement {}
export const UaiAccordion: {
    prototype: UaiAccordion;
    new (): UaiAccordion;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
