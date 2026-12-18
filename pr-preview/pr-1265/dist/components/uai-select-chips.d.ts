import type { Components, JSX } from "../types/components";

interface UaiSelectChips extends Components.UaiSelectChips, HTMLElement {}
export const UaiSelectChips: {
    prototype: UaiSelectChips;
    new (): UaiSelectChips;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
