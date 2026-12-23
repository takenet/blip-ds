import React from 'react';
import { translate, useStorybookLocale } from '../../.storybook/Localization';

export default {
  title: 'BDS Snippets/Search',
};

const COPY = {
  en: {
    search: 'Search',
    blipServices: 'Blip services',
    searchPeople: 'Search people',
  },
  'pt-BR': {
    search: 'Procurar',
    blipServices: 'Serviços Blip',
    searchPeople: 'Procurar pessoas',
  },
  es: {
    search: 'Buscar',
    blipServices: 'Servicios de Blip',
    searchPeople: 'Buscar personas',
  },
};

export const BasicSearch = (args) => {
  const locale = useStorybookLocale();
  const el = document.getElementsByClassName('sb-story');
  if (el.length !== 0) {
    el[0].style.width = '500px';
  }
  return <bds-input icon="search" placeholder={translate(COPY, 'search', locale)}></bds-input>;
};

export const SearchWithButton = (args) => {
  const locale = useStorybookLocale();
  const el = document.getElementsByClassName('sb-story');
  if (el.length !== 0) {
    el[0].style.width = '500px';
  }
  return (
    <bds-grid gap="1">
      <bds-input icon="search" placeholder={translate(COPY, 'blipServices', locale)}></bds-input>
      <bds-button>{translate(COPY, 'search', locale)}</bds-button>
    </bds-grid>
  );
};

export const SearchWithOptions = (args) => {
  const locale = useStorybookLocale();
  const el = document.getElementsByClassName('sb-story');
  if (el.length !== 0) {
    el[0].style.width = '500px';
  }
  return (
    <bds-autocomplete icon="search" placeholder={translate(COPY, 'searchPeople', locale)}>
      <bds-select-option value="1">Millie Bobby</bds-select-option>
      <bds-select-option value="2">Finn Wolfhard</bds-select-option>
      <bds-select-option value="3">David Harbour</bds-select-option>
      <bds-select-option value="4">Gaten Matarazzo</bds-select-option>
      <bds-select-option value="5">Caleb McLaughlin</bds-select-option>
      <bds-select-option value="6">Noah Schnapp</bds-select-option>
    </bds-autocomplete>
  );
};
