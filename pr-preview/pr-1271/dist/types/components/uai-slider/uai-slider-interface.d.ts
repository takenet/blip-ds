export type UaiSliderType = 'fill' | 'range' | 'no-linear';
export type UaiSliderLanguage = 'pt_BR' | 'en_US' | 'es_ES';
export interface UaiSliderStepOption {
    value: number;
    name: string;
    tooltip?: string;
}
export type UaiSliderValue = number | [number, number];
export type UaiSliderChangeDetail = UaiSliderStepOption | UaiSliderValue;
