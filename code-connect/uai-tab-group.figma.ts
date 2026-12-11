// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=4402-29317
// source=src/components/uai-tab-group/uai-tab-group.tsx
// component=UaiTabGroup
import figma from 'figma';

export default {
  example: figma.code`<UaiTabGroup>
  <UaiTabItem label="Visão geral">Conteúdo da aba 1</UaiTabItem>
  <UaiTabItem label="Configurações">Conteúdo da aba 2</UaiTabItem>
</UaiTabGroup>`,
  imports: ['import { UaiTabGroup, UaiTabItem } from "blip-ds-react/dist/components"'],
  id: 'uai-tab-group',
  metadata: { nestable: true },
};
