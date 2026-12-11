// url=https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=4752-96
// source=src/components/uai-empty-state/uai-empty-state.tsx
// component=UaiEmptyState
import figma from 'figma';

const instance = figma.selectedInstance;
const variant = instance.getEnum('variant', { page: 'page', inline: 'inline' });
const tone = instance.getEnum('tone', { neutral: 'neutral', error: 'error' });
const heading = instance.getString('heading') || 'Título curto do estado';
const showDescription = instance.getBoolean('showDescription');
const description = instance.getString('description');
const showActions = instance.getBoolean('showActions');

const resolveIconName = () => {
  if (tone === 'error') return 'error';
  const swap = instance.getInstanceSwap('icon');
  if (swap && swap.type === 'INSTANCE' && swap.hasCodeConnect()) {
    const props = swap.executeTemplate().metadata.props;
    if (props && props.name) return props.name;
  }
  return 'message-ballon';
};

const str = (value: string) => JSON.stringify(value);
const iconName = resolveIconName();
const attrs = [
  variant !== 'page' ? ` variant="${variant}"` : '',
  tone !== 'neutral' ? ` tone="${tone}"` : '',
  ` icon="${iconName}"`,
  ` heading={${str(heading)}}`,
  showDescription && description ? ` description={${str(description)}}` : '',
].join('');

const example = showActions
  ? figma.code`<UaiEmptyState${attrs}>
  <UaiButton slot="actions" variant="outline" size="short">Tentar novamente</UaiButton>
</UaiEmptyState>`
  : figma.code`<UaiEmptyState${attrs} />`;

export default {
  example,
  imports: [
    showActions
      ? 'import { UaiButton, UaiEmptyState } from "blip-ds-react/dist/components"'
      : 'import { UaiEmptyState } from "blip-ds-react/dist/components"',
  ],
  id: 'uai-empty-state',
  metadata: { nestable: true },
};
