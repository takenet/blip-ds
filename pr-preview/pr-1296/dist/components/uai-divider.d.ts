import type { Components, JSX } from "../types/components";

interface UaiDivider extends Components.UaiDivider, HTMLElement {}
export const UaiDivider: {
    prototype: UaiDivider;
    new (): UaiDivider;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
