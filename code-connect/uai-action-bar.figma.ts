// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=5203-130
// source=src/components/uai-action-bar/uai-action-bar.tsx
// component=UaiActionBar
import figma from 'figma';

const instance = figma.selectedInstance;
const position = instance.getEnum('position', {
  floating: 'floating',
  docked: 'docked',
});
const showCancel = instance.getBoolean('showCancel');
const showRequirement = instance.getBoolean('showRequirement');
const requirementText = instance.getString('requirementText');
const showUpdated = instance.getBoolean('showUpdated');
const updatedText = instance.getString('updatedText');
const showSaving = instance.getBoolean('showSaving');
const savingText = instance.getString('savingText');
const showSecondaryAction = instance.getBoolean('showSecondaryAction');

const str = (value: string) => JSON.stringify(value);
const attrs = [
  position === 'docked' ? ' position="docked"' : '',
  !showCancel ? ' showCancel={false}' : '',
  showRequirement && requirementText ? ` requirementText={${str(requirementText)}}` : '',
  showUpdated && updatedText ? ` updatedText={${str(updatedText)}}` : '',
  showSaving ? ' saving' : '',
  showSaving && savingText && savingText !== 'Salvando alterações' ? ` savingText={${str(savingText)}}` : '',
  !showSecondaryAction ? ' showSecondaryAction={false}' : '',
].join('');

export default {
  example: figma.code`<UaiActionBar${attrs} />`,
  imports: ['import { UaiActionBar } from "blip-ds-react/dist/components"'],
  id: 'uai-action-bar',
  metadata: { nestable: false },
};
