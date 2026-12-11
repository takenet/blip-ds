import type { Components, JSX } from "../types/components";

interface UaiAccordionHeader extends Components.UaiAccordionHeader, HTMLElement {}
export const UaiAccordionHeader: {
    prototype: UaiAccordionHeader;
    new (): UaiAccordionHeader;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
