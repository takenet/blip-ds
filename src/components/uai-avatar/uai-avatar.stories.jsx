import React, { useState } from 'react';
import { UaiAvatar, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-avatar.mdx';

const COPY = {
  en: {
    clickToChangePhoto: 'Click the photo to change the image.',
    brokenThumbnail: 'broken thumbnail',
    nameOnly: 'name only',
    noNameOrThumbnail: 'no name or thumbnail',
    uploadClicks: 'upload · clicks:',
    openUploadUpdated: 'openUpload · image updated',
    morePeople: '5 more people',
    personWithoutPhoto: 'Person without photo',
  },
  'pt-BR': {
    clickToChangePhoto: 'Clique na foto para trocar a imagem.',
    brokenThumbnail: 'thumbnail com erro',
    nameOnly: 'só name',
    noNameOrThumbnail: 'sem name e sem thumbnail',
    uploadClicks: 'upload · cliques:',
    openUploadUpdated: 'openUpload · imagem trocada',
    morePeople: 'Mais 5 pessoas',
    personWithoutPhoto: 'Pessoa sem foto',
  },
  es: {
    clickToChangePhoto: 'Haz clic en la foto para cambiar la imagen.',
    brokenThumbnail: 'thumbnail con error',
    nameOnly: 'solo name',
    noNameOrThumbnail: 'sin name ni thumbnail',
    uploadClicks: 'upload · clics:',
    openUploadUpdated: 'openUpload · imagen actualizada',
    morePeople: '5 personas más',
    personWithoutPhoto: 'Persona sin foto',
  },
};

export default {
  id: 'uai-components-avatar',
  title: 'Components/Visual Elements/Avatar',
  component: UaiAvatar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: DocumentationTemplate,
    },
  },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'}>
        <Story />
      </UaiThemeProvider>
    ),
  ],
};

const photo = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&h=160&fit=crop&crop=faces';
// `.invalid` never resolves, so the image always fails and the avatar falls back to the initials.
const brokenPhoto = 'https://example.invalid/avatar.png';
const sizes = ['micro', 'extra-small', 'small', 'standard', 'large', 'extra-large'];
const colors = ['colorLetter', 'system', 'success', 'warning', 'error', 'info', 'surface'];

const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'end', gap: 'var(--uai-spacing-lg)' };
const column = { display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)' };
const item = { display: 'grid', justifyItems: 'center', gap: 'var(--uai-spacing-xs)' };
const caption = {
  fontFamily: 'monospace',
  fontSize: 'var(--uai-caption-font-size)',
  color: 'var(--uai-content-secondary)',
};

const Labeled = ({ label, children }) => (
  <div style={item}>
    {children}
    <span style={caption}>{label}</span>
  </div>
);

/**
 * Test all properties.
 */
export const Playground = (args) => <UaiAvatar {...args} />;

Playground.args = {
  name: 'Alex Brown',
  thumbnail: '',
  size: 'standard',
  color: 'colorLetter',
  upload: false,
  openUpload: false,
  ellipsis: null,
  dataTest: '',
};

Playground.argTypes = {
  name: {
    description:
      'Person name. Initials use the first letter of the first and last name, and the name also serves as the accessible name of the avatar.',
    control: 'text',
  },
  thumbnail: {
    description: 'Image URL. If the image fails to load, the avatar falls back to the initials from `name`.',
    control: 'text',
  },
  size: {
    table: { defaultValue: { summary: 'standard' } },
    description: 'Avatar diameter, from `sizing/lg` (`micro`) to `sizing/5xl` (`extra-large`).',
    options: sizes,
    control: { type: 'select' },
  },
  color: {
    table: { defaultValue: { summary: 'colorLetter' } },
    description:
      'Background for initials. `colorLetter` chooses a color from the name initial; `surface` is the neutral UAI Core background.',
    options: colors,
    control: { type: 'select' },
  },
  upload: {
    description: 'Shows the upload icon on hover and focus. Clicking only emits `uaiClickAvatar`.',
    control: 'boolean',
  },
  openUpload: {
    description:
      'Opens the image picker when the avatar is activated. The selected image becomes `thumbnail` and is emitted in `uaiImageUpload`.',
    control: 'boolean',
  },
  ellipsis: {
    description: 'Shows `+N` instead of the image or initials, as a group counter.',
    control: 'number',
  },
  dataTest: { description: 'Value of `data-test` on the avatar for automated tests.', control: 'text' },
  src: {
    table: { category: 'deprecated' },
    description: 'Deprecated: use `thumbnail`.',
    control: false,
  },
  label: {
    table: { category: 'deprecated' },
    description: 'Deprecated: use `name`.',
    control: false,
  },
  initials: {
    table: { category: 'deprecated' },
    description: 'Deprecated: initials come from `name`. Without `name`, uses at most 2 characters.',
    control: false,
  },
};

const usageSource = `import React, { useState } from 'react';
import { UaiAvatar, UaiThemeProvider } from 'blip-ds-react/dist/components';
import 'blip-tokens/uai-icons/css';

export function ProfileHeader() {
  const [photo, setPhoto] = useState('${photo}');

  return (
    <UaiThemeProvider theme="light">
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--uai-spacing-md)' }}>
        <UaiAvatar
          name="Alex Brown"
          thumbnail={photo}
          size="large"
          openUpload
          onUaiImageUpload={(event) => setPhoto(event.detail)}
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-2xs)' }}>
          <strong>Alex Brown</strong>
          <span>Click the photo to change the image.</span>
        </div>
      </div>
    </UaiThemeProvider>
  );
}`;

/**
 * Profile header. Activating the avatar opens the image picker; the chosen image arrives in `onUaiImageUpload`
 * as a data URL and updates the state.
 */
export const Usage = () => {
  const locale = useStorybookLocale();
  const [image, setImage] = useState(photo);

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--uai-spacing-md)' }}>
      <UaiAvatar
        name="Alex Brown"
        thumbnail={image}
        size="large"
        openUpload
        onUaiImageUpload={(event) => setImage(event.detail)}
      />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-2xs)' }}>
        <strong>Alex Brown</strong>
        <span style={caption}>{translate(COPY, 'clickToChangePhoto', locale)}</span>
      </div>
    </div>
  );
};

Usage.parameters = {
  docs: { source: { code: usageSource, language: 'jsx' } },
};

/**
 * All six sizes, with initials and with an image. Long names keep two initials inside the circle.
 */
export const Sizes = () => (
  <div style={column}>
    <div style={row}>
      {sizes.map((size) => (
        <Labeled key={size} label={size}>
          <UaiAvatar size={size} name="Maria Eduarda dos Santos Albuquerque" />
        </Labeled>
      ))}
    </div>
    <div style={row}>
      {sizes.map((size) => (
        <Labeled key={size} label={size}>
          <UaiAvatar size={size} name="Alex Brown" thumbnail={photo} />
        </Labeled>
      ))}
    </div>
  </div>
);

/**
 * All colors, including `surface`, the neutral UAI Core background. With `colorLetter` (default), the color comes from
 * the initial of the name.
 */
export const Colors = () => (
  <div style={column}>
    <div style={row}>
      {colors.map((color) => (
        <Labeled key={color} label={color}>
          <UaiAvatar color={color} name="Alex Brown" />
        </Labeled>
      ))}
    </div>
    <div style={caption}>colorLetter</div>
    <div style={row}>
      {['Ana Souza', 'Bruno Lima', 'Carla Dias', 'Diego Rocha', 'Elisa Moura'].map((name) => (
        <Labeled key={name} label={name}>
          <UaiAvatar name={name} />
        </Labeled>
      ))}
    </div>
  </div>
);

/**
 * Loaded image, failed image (falls back to initials), name only, and neither name nor image (user icon).
 */
export const ImageFallback = () => {
  const locale = useStorybookLocale();
  return (
    <div style={row}>
      <Labeled label="thumbnail">
        <UaiAvatar name="Alex Brown" thumbnail={photo} />
      </Labeled>
      <Labeled label={translate(COPY, 'brokenThumbnail', locale)}>
        <UaiAvatar name="Alex Brown" thumbnail={brokenPhoto} />
      </Labeled>
      <Labeled label={translate(COPY, 'nameOnly', locale)}>
        <UaiAvatar name="Alex Brown" />
      </Labeled>
      <Labeled label={translate(COPY, 'noNameOrThumbnail', locale)}>
        <UaiAvatar />
      </Labeled>
    </div>
  );
};

/**
 * `upload` shows the upload icon on hover and focus and only emits clicks. `openUpload` opens the image picker and
 * replaces the image.
 */
export const Upload = () => {
  const locale = useStorybookLocale();
  const [clicks, setClicks] = useState(0);
  const [uploaded, setUploaded] = useState(false);

  return (
    <div style={row}>
      <Labeled label={`${translate(COPY, 'uploadClicks', locale)} ${clicks}`}>
        <UaiAvatar
          name="Alex Brown"
          thumbnail={photo}
          upload
          onUaiClickAvatar={() => setClicks((count) => count + 1)}
        />
      </Labeled>
      <Labeled label={uploaded ? translate(COPY, 'openUploadUpdated', locale) : 'openUpload'}>
        <UaiAvatar name="Bruno Lima" openUpload onUaiImageUpload={() => setUploaded(true)} />
      </Labeled>
    </div>
  );
};

/**
 * `+N` counter at the end of an avatar group. `name` provides the accessible name for the counter.
 */
export const Ellipsis = () => {
  const locale = useStorybookLocale();
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--uai-spacing-xs)' }}>
      <UaiAvatar size="small" name="Alex Brown" thumbnail={photo} />
      <UaiAvatar size="small" name="Bruno Lima" />
      <UaiAvatar size="small" name="Carla Dias" />
      <UaiAvatar size="small" name={translate(COPY, 'morePeople', locale)} color="surface" ellipsis={5} />
    </div>
  );
};

/**
 * Without `name`, the avatar is decorative: use when adjacent text already identifies the person.
 */
export const Decorative = () => {
  const locale = useStorybookLocale();
  return (
    <div style={column}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--uai-spacing-sm)' }}>
        <UaiAvatar size="small" thumbnail={photo} />
        <span>Alex Brown</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--uai-spacing-sm)' }}>
        <UaiAvatar size="small" />
        <span>{translate(COPY, 'personWithoutPhoto', locale)}</span>
      </div>
    </div>
  );
};
