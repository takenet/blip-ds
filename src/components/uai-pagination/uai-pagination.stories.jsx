import React, { useState } from 'react';
import { UaiPagination, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-pagination.mdx';

const COPY = {
  en: {
    currentPage: 'Current page:',
    page: 'Page',
    itemsPerPage: 'items per page',
  },
  'pt-BR': {
    currentPage: 'Página atual:',
    page: 'Página',
    itemsPerPage: 'itens por página',
  },
  es: {
    currentPage: 'Página actual:',
    page: 'Página',
    itemsPerPage: 'elementos por página',
  },
};

const toComponentLanguage = (locale) => (locale === 'pt-BR' ? 'pt_BR' : locale === 'es' ? 'es_MX' : 'en_US');

export default {
  id: 'uai-components-pagination',
  title: 'Components/Navigation/Pagination',
  component: UaiPagination,
  tags: ['autodocs'],
  parameters: { docs: { page: DocumentationTemplate } },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'}>
        <div style={{ minHeight: 'calc(8 * var(--uai-control-height-medium))' }}>
          <Story />
        </div>
      </UaiThemeProvider>
    ),
  ],
};

export const Playground = (args) => <UaiPagination {...args} />;
Playground.args = {
  page: 1,
  pages: 10,
  pageCounter: true,
  language: 'en_US',
};
Playground.argTypes = {
  language: { control: 'select', options: ['pt_BR', 'en_US', 'es_MX'] },
};

export const Controlled = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [page, setPage] = useState(3);
  return (
    <>
      <UaiPagination
        page={page}
        pages={12}
        pageCounter
        language={toComponentLanguage(locale)}
        onUaiPaginationChange={(event) => setPage(event.detail)}
      />
      <p>{`${t('currentPage')} ${page}`}</p>
    </>
  );
};

export const WithItemsPerPage = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  return (
    <>
      <UaiPagination
        page={page}
        total={248}
        pageSize={pageSize}
        pageSizeOptions={[10, 20, 50]}
        pageCounter
        language={toComponentLanguage(locale)}
        onUaiPaginationChange={(event) => setPage(event.detail)}
        onUaiPageSizeChange={(event) => setPageSize(event.detail)}
      />
      <p>{`${t('page')} ${page}, ${pageSize} ${t('itemsPerPage')}`}</p>
    </>
  );
};

export const SinglePage = () => {
  const locale = useStorybookLocale();
  return <UaiPagination pages={1} pageCounter language={toComponentLanguage(locale)} />;
};

export const Languages = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)' }}>
    {['pt_BR', 'en_US', 'es_MX'].map((language) => (
      <UaiPagination key={language} language={language} page={2} total={95} pageSize={10} pageSizeOptions={[10, 20]} pageCounter />
    ))}
  </div>
);
