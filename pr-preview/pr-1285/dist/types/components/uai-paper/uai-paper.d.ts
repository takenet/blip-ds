import { ComponentInterface } from '../../stencil-public-runtime';
import { PaperElevation, PaperBackground, BorderColor } from './uai-paper-interface';
/**
 * Surface that groups content on the page, with an optional elevation, border and background. Use as the base of
 * panels and sections; pair with uai-card when the content has a heading, actions or a footer; avoid nesting papers
 * to build hierarchy.
 *
 * @slot - Content of the surface.
 */
export declare class UaiPaper implements ComponentInterface {
    hasBorder: boolean;
    constElevation: string;
    /**
     * Size. Entered as one of the size. Can be one of:
     * 'static', 'primary', 'secondary';
     */
    elevation?: PaperElevation;
    /**
     * Data test is the prop to specifically test the component action object.
     */
    dataTest?: string;
    /**
     * Prop for set the border of the component.
     */
    border?: boolean;
    /**
     * Prop for set the height of the component.
     */
    height?: string;
    /**
     * Prop for set the width of the component.
     */
    width?: string;
    /**
     * Prop for set the background color.
     */
    bgColor?: PaperBackground;
    /**
     * Prop for set the border color.
     */
    borderColor?: BorderColor;
    borderChanged(): void;
    componentWillLoad(): void;
    render(): any;
}
