import type { Components, JSX } from "../types/components";

interface UaiAccordionBody extends Components.UaiAccordionBody, HTMLElement {}
export const UaiAccordionBody: {
    prototype: UaiAccordionBody;
    new (): UaiAccordionBody;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
