import React from 'react';
import {
  UaiThemeProvider,
  UaiInput,
  UaiButton,
  UaiIconButton,
  UaiFilterBar,
  UaiTypo,
} from '../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../.storybook/Localization';

export default {
  id: 'uai-snippets-borda-de-controle',
  title: 'Patterns & Snippets/Borda de controle',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Input, outline `content` button and icon button, and filter bar side by side in light and dark themes. All use the same border tokens as `uai-input`: `border/input` at rest, `content/secondary` on hover, `border/ring` on focus, and `border/default` when disabled. Hover over the controls to compare the hover state.',
      },
    },
  },
};

const COPY = {
  en: {
    light: 'Light',
    dark: 'Dark',
    resting: 'Resting',
    disabled: 'Disabled',
    filterBar: 'Filter bar',
    searchAria: 'Search',
    searchDisabledAria: 'Search disabled',
    searchPlaceholder: 'Name, phone, or email',
    filters: 'Filters',
    moreOptionsAria: 'More options',
    moreOptionsDisabledAria: 'More options disabled',
    filterSearchPlaceholder: 'Search metrics or campaigns',
  },
  'pt-BR': {
    light: 'Light',
    dark: 'Dark',
    resting: 'Repouso',
    disabled: 'Desabilitado',
    filterBar: 'Filter bar',
    searchAria: 'Buscar',
    searchDisabledAria: 'Buscar desabilitado',
    searchPlaceholder: 'Nome, telefone ou e-mail',
    filters: 'Filtros',
    moreOptionsAria: 'Mais opções',
    moreOptionsDisabledAria: 'Mais opções desabilitado',
    filterSearchPlaceholder: 'Buscar indicadores ou campanhas',
  },
  es: {
    light: 'Claro',
    dark: 'Oscuro',
    resting: 'Reposo',
    disabled: 'Deshabilitado',
    filterBar: 'Barra de filtros',
    searchAria: 'Buscar',
    searchDisabledAria: 'Buscar deshabilitado',
    searchPlaceholder: 'Nombre, teléfono o correo electrónico',
    filters: 'Filtros',
    moreOptionsAria: 'Más opciones',
    moreOptionsDisabledAria: 'Más opciones deshabilitado',
    filterSearchPlaceholder: 'Buscar indicadores o campañas',
  },
};

const columnStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--uai-spacing-lg)',
  padding: 'var(--uai-spacing-xl)',
  backgroundColor: 'var(--uai-surface-background)',
  minHeight: '100%',
};

const rowStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 'var(--uai-spacing-xs)',
};

const Section = ({ title, children }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-xs)' }}>
    <UaiTypo variant="body-sm" bold="medium" margin={false}>
      <span style={{ color: 'var(--uai-content-secondary)' }}>{title}</span>
    </UaiTypo>
    {children}
  </div>
);

const ThemeColumn = ({ theme, locale }) => {
  const t = (key) => translate(COPY, key, locale);

  return (
    <div style={{ flex: '1 1 0', minWidth: 0, display: 'flex' }}>
      <UaiThemeProvider theme={theme} style={{ display: 'block', width: '100%' }}>
        <div style={columnStyle}>
          <UaiTypo variant="heading-md" bold="semibold" margin={false}>
            {theme === 'light' ? t('light') : t('dark')}
          </UaiTypo>

          <Section title={t('resting')}>
            <div style={rowStyle}>
              <div style={{ flex: '1 1 0', minWidth: 0 }}>
                <UaiInput aria-label={t('searchAria')} placeholder={t('searchPlaceholder')} icon="search" />
              </div>
              <UaiButton variant="outline" color="content" iconLeft="filter">
                {t('filters')}
              </UaiButton>
              <UaiIconButton variant="outline" color="content" icon="more-options-vertical" aria-label={t('moreOptionsAria')} />
            </div>
          </Section>

          <Section title={t('disabled')}>
            <div style={rowStyle}>
              <div style={{ flex: '1 1 0', minWidth: 0 }}>
                <UaiInput
                  aria-label={t('searchDisabledAria')}
                  placeholder={t('searchPlaceholder')}
                  icon="search"
                  disabled
                />
              </div>
              <UaiButton variant="outline" color="content" iconLeft="filter" disabled>
                {t('filters')}
              </UaiButton>
              <UaiIconButton
                variant="outline"
                color="content"
                icon="more-options-vertical"
                aria-label={t('moreOptionsDisabledAria')}
                disabled
              />
            </div>
          </Section>

          <Section title={t('filterBar')}>
            <UaiFilterBar searchPlaceholder={t('filterSearchPlaceholder')} />
          </Section>
        </div>
      </UaiThemeProvider>
    </div>
  );
};

export const LadoALado = () => {
  const locale = useStorybookLocale();

  return (
    <div style={{ display: 'flex', width: '100%', minHeight: '100vh' }}>
      <ThemeColumn theme="light" locale={locale} />
      <ThemeColumn theme="dark" locale={locale} />
    </div>
  );
};
LadoALado.storyName = 'Light e dark lado a lado';
