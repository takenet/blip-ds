// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=5060-3013
// source=src/components/uai-page-header/uai-page-header.tsx
// component=UaiPageHeader
import figma from 'figma';

const instance = figma.selectedInstance;
const composition = instance.getEnum('composition', {
  title: 'title',
  breadcrumb: 'breadcrumb',
});
const title = instance.getString('title') || 'Título da página';
const showActions = instance.getBoolean('showActions');

const str = (value: string) => JSON.stringify(value);
const attrs = [
  composition === 'breadcrumb'
    ? ` items={[{ label: "Início", href: "/" }, { label: ${str(title)} }]}`
    : ` heading={${str(title)}}`,
].join('');

const example = showActions
  ? figma.code`<UaiPageHeader${attrs}>
  <UaiButton slot="actions">Nova ação</UaiButton>
</UaiPageHeader>`
  : figma.code`<UaiPageHeader${attrs} />`;

export default {
  example,
  imports: [
    showActions
      ? 'import { UaiButton, UaiPageHeader } from "blip-ds-react/dist/components"'
      : 'import { UaiPageHeader } from "blip-ds-react/dist/components"',
  ],
  id: 'uai-page-header',
  metadata: { nestable: false },
};
