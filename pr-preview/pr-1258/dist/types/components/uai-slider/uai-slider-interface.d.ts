export type UaiSliderType = 'fill' | 'range' | 'no-linear';
export interface UaiSliderStepOption {
    value: number;
    name: string;
    tooltip?: string;
}
export type UaiSliderValue = number | [number, number];
export type UaiSliderChangeDetail = UaiSliderStepOption | UaiSliderValue;
