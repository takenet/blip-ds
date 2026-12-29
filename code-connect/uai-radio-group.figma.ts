// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=4185-569
// source=src/components/uai-radio-group/uai-radio-group.tsx
// component=UaiRadioGroup
import figma from 'figma';

const instance = figma.selectedInstance;
const label = instance.getString('Group label') || 'Forma de pagamento';
const value = instance.getEnum('Value', { None: '', Card: 'card', Invoice: 'invoice', Pix: 'pix' });
const disabled = instance.getEnum('State', { Default: false, Disabled: true });

const str = (text: string) => JSON.stringify(text);
// The visible title in Figma is an example composition; in code it names the group.
const attrs = [
  ` aria-label={${str(label)}}`,
  ' name="payment"',
  value ? ` value="${value}"` : '',
  disabled ? ' disabled' : '',
].join('');

export default {
  example: figma.code`<UaiRadioGroup${attrs}>
  <UaiRadio value="card" label="Cartão de crédito" />
  <UaiRadio value="invoice" label="Boleto" />
  <UaiRadio value="pix" label="Pix" />
</UaiRadioGroup>`,
  imports: ['import { UaiRadio, UaiRadioGroup } from "blip-ds-react/dist/components"'],
  id: 'uai-radio-group',
  metadata: { nestable: true },
};
