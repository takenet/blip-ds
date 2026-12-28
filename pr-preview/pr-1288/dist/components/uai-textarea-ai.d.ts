import type { Components, JSX } from "../types/components";

interface UaiTextareaAi extends Components.UaiTextareaAi, HTMLElement {}
export const UaiTextareaAi: {
    prototype: UaiTextareaAi;
    new (): UaiTextareaAi;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
