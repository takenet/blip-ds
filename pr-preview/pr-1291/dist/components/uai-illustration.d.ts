import type { Components, JSX } from "../types/components";

interface UaiIllustration extends Components.UaiIllustration, HTMLElement {}
export const UaiIllustration: {
    prototype: UaiIllustration;
    new (): UaiIllustration;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
