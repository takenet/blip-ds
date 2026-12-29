// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=5456-298
// source=src/components/uai-dropdown/uai-dropdown.tsx
// component=UaiDropdown
import figma from 'figma';

const instance = figma.selectedInstance;
const open = instance.getEnum('open', { false: false, true: true });
const position = instance.getEnum('position', {
  'bottom-left': 'bottom-left',
  'bottom-right': 'bottom-right',
  'top-left': 'top-left',
  'top-right': 'top-right',
});
const showHeader = instance.getBoolean('showHeader');
const showFooter = instance.getBoolean('showFooter');
const content = instance.getSlot('Content');

// The heading in the header names the panel; without a header it needs a label. The activator, header and footer take a
// slot attribute on the element itself, which a Figma slot cannot add, so only the body comes from the design.
const attrs = [` position="${position}"`, open ? ' open' : '', !showHeader ? ' label="Opções"' : ''].join('');
const header = showHeader
  ? '\n  <UaiTypo slot="header" variant="title-md" bold="semibold" tag="h2" margin={false}>Título</UaiTypo>'
  : '';
const footer = showFooter ? '\n  <UaiButton slot="footer">Aplicar</UaiButton>' : '';
const components = showHeader ? 'UaiButton, UaiDropdown, UaiTypo' : 'UaiButton, UaiDropdown';

export default {
  example: figma.code`<UaiDropdown${attrs}>
  <UaiButton slot="activator" variant="outline">Abrir dropdown</UaiButton>${header}
  ${content}${footer}
</UaiDropdown>`,
  imports: [`import { ${components} } from "blip-ds-react/dist/components"`],
  id: 'uai-dropdown',
  metadata: { nestable: false },
};
