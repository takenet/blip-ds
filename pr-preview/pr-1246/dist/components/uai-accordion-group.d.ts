import type { Components, JSX } from "../types/components";

interface UaiAccordionGroup extends Components.UaiAccordionGroup, HTMLElement {}
export const UaiAccordionGroup: {
    prototype: UaiAccordionGroup;
    new (): UaiAccordionGroup;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
