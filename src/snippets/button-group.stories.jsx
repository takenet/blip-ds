import React, { useState, useEffect } from 'react';
import { translate, useStorybookLocale } from '../../.storybook/Localization';

export default {
  title: 'BDS Snippets/Button Group',
};

const COPY = {
  en: {
    selectedButton: 'Selected button:',
    selectGroup: 'Select a Group',
    selectedGroup: 'Selected group:',
    group1: 'Group 1',
    group2: 'Group 2',
    group3: 'Group 3',
    selectCategory: 'Select a Category',
    categoryItems: 'Category items:',
    catTech: 'Technology',
    catFashion: 'Fashion',
    catSports: 'Sports',
    itemLaptop: 'Laptop',
    itemSmartphone: 'Smartphone',
    itemTablet: 'Tablet',
    itemClothes: 'Clothes',
    itemShoes: 'Shoes',
    itemAccessories: 'Accessories',
    itemBall: 'Ball',
    itemRacket: 'Racket',
    itemSneakers: 'Sneakers',
    selectTheme: 'Select a Theme',
    lightTheme: 'Light Theme',
    darkTheme: 'Dark Theme',
    themedHeading: 'Content with theme applied',
    themedDescription: 'This content will be styled according to the selected theme.',
    selectMultipleOptions: 'Select Multiple Options',
    selectedOptions: 'Selected options:',
    optionA: 'Option A',
    optionB: 'Option B',
    optionC: 'Option C',
    optionD: 'Option D',
  },
  'pt-BR': {
    selectedButton: 'Botão selecionado:',
    selectGroup: 'Selecione um Grupo',
    selectedGroup: 'Grupo selecionado:',
    group1: 'Grupo 1',
    group2: 'Grupo 2',
    group3: 'Grupo 3',
    selectCategory: 'Selecione uma Categoria',
    categoryItems: 'Itens da Categoria:',
    catTech: 'Tecnologia',
    catFashion: 'Moda',
    catSports: 'Esportes',
    itemLaptop: 'Laptop',
    itemSmartphone: 'Smartphone',
    itemTablet: 'Tablet',
    itemClothes: 'Roupas',
    itemShoes: 'Calçados',
    itemAccessories: 'Acessórios',
    itemBall: 'Bola',
    itemRacket: 'Raquete',
    itemSneakers: 'Tênis',
    selectTheme: 'Selecione um Tema',
    lightTheme: 'Tema Claro',
    darkTheme: 'Tema Escuro',
    themedHeading: 'Conteúdo com tema aplicado',
    themedDescription: 'Este conteúdo será estilizado conforme o tema selecionado.',
    selectMultipleOptions: 'Selecione Opções Múltiplas',
    selectedOptions: 'Opções Selecionadas:',
    optionA: 'Opção A',
    optionB: 'Opção B',
    optionC: 'Opção C',
    optionD: 'Opção D',
  },
  es: {
    selectedButton: 'Botón seleccionado:',
    selectGroup: 'Selecciona un Grupo',
    selectedGroup: 'Grupo seleccionado:',
    group1: 'Grupo 1',
    group2: 'Grupo 2',
    group3: 'Grupo 3',
    selectCategory: 'Selecciona una Categoría',
    categoryItems: 'Elementos de la Categoría:',
    catTech: 'Tecnología',
    catFashion: 'Moda',
    catSports: 'Deportes',
    itemLaptop: 'Portátil',
    itemSmartphone: 'Smartphone',
    itemTablet: 'Tableta',
    itemClothes: 'Ropa',
    itemShoes: 'Calzado',
    itemAccessories: 'Accesorios',
    itemBall: 'Pelota',
    itemRacket: 'Raqueta',
    itemSneakers: 'Zapatillas',
    selectTheme: 'Selecciona un Tema',
    lightTheme: 'Tema Claro',
    darkTheme: 'Tema Oscuro',
    themedHeading: 'Contenido con tema aplicado',
    themedDescription: 'Este contenido se estilizará según el tema seleccionado.',
    selectMultipleOptions: 'Selecciona Múltiples Opciones',
    selectedOptions: 'Opciones Seleccionadas:',
    optionA: 'Opción A',
    optionB: 'Opción B',
    optionC: 'Opción C',
    optionD: 'Opción D',
  },
};

export const SimpleButtonGroup = (args) => (
  <bds-button-group>
    <bds-button icon-left="builder-publish-bot"></bds-button>
    <bds-button icon-left="search"></bds-button>
    <bds-button icon-left="email"></bds-button>
    <bds-button icon-left="bell"></bds-button>
    <bds-button icon-left="settings-general"></bds-button>
  </bds-button-group>
);

export const InteractiveButtonGroup = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [selectedButton, setSelectedButton] = useState('');

  useEffect(() => {
    const buttonGroup = document.getElementById('button-group');

    buttonGroup.addEventListener('buttonSelected', (obj) => {
      setSelectedButton(obj.detail);
    });

    return () => {
      buttonGroup.removeEventListener('buttonSelected', (obj) => {
        setSelectedButton('');
      });
    };
  }, []);

  return (
    <div>
      <bds-button-group id="button-group">
        <bds-button icon-left="builder-publish-bot" id="bot-builder-publish"></bds-button>
        <bds-button icon-left="search" id="bot-search"></bds-button>
        <bds-button icon-left="email" id="bot-email"></bds-button>
        <bds-button icon-left="bell" id="bot-bell"></bds-button>
        <bds-button icon-left="settings-general" id="bot-settings"></bds-button>
      </bds-button-group>
      <bds-grid padding="y-3">
        <bds-typo>
          <strong>{t('selectedButton')}</strong> {selectedButton}
        </bds-typo>
      </bds-grid>
    </div>
  );
};

const DATA = [
  { id: 1, nameKey: 'group1' },
  { id: 2, nameKey: 'group2' },
  { id: 3, nameKey: 'group3' },
];

export const CompleteButtonGroup = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [selectedGroupId, setSelectedGroupId] = useState(null);

  const selectedGroup = DATA.find((group) => group.id === selectedGroupId);

  const handleGroupSelection = (groupId) => {
    setSelectedGroupId(groupId);
  };

  return (
    <bds-card height="fit-content" width="500px">
      <bds-card-header align="center">
        <bds-card-title text={t('selectGroup')}></bds-card-title>
      </bds-card-header>
      <bds-card-content>
        <bds-button-group>
          {DATA.map((group) => (
            <bds-button
              key={group.id}
              onClick={() => handleGroupSelection(group.id)}
              variant={group.id === selectedGroupId ? 'solid' : 'outline'}
            >
              {t(group.nameKey)}
            </bds-button>
          ))}
        </bds-button-group>
      </bds-card-content>
      <bds-card-footer align="center">
        <bds-typo variant="fs-14">
          {t('selectedGroup')} {selectedGroup ? t(selectedGroup.nameKey) : null}
        </bds-typo>
      </bds-card-footer>
    </bds-card>
  );
};

const DATAGroup = [
  { id: 1, categoryKey: 'catTech', itemKeys: ['itemLaptop', 'itemSmartphone', 'itemTablet'] },
  { id: 2, categoryKey: 'catFashion', itemKeys: ['itemClothes', 'itemShoes', 'itemAccessories'] },
  { id: 3, categoryKey: 'catSports', itemKeys: ['itemBall', 'itemRacket', 'itemSneakers'] },
];

export const FilterButtonGroup = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const selectedCategoryObj = DATAGroup.find((data) => data.id === selectedCategoryId);
  const filteredItems = selectedCategoryObj ? selectedCategoryObj.itemKeys.map(t) : [];

  return (
    <bds-card height="fit-content" width="500px">
      <bds-card-header align="center">
        <bds-card-title text={t('selectCategory')}></bds-card-title>
      </bds-card-header>
      <bds-card-content>
        <bds-button-group>
          {DATAGroup.map((data) => (
            <bds-button
              key={data.id}
              onClick={() => setSelectedCategoryId(data.id)}
              variant={data.id === selectedCategoryId ? 'solid' : 'outline'}
            >
              {t(data.categoryKey)}
            </bds-button>
          ))}
        </bds-button-group>
        <bds-grid margin="t-2" direction="column">
          <bds-typo bold="bold">
            {t('categoryItems')} {selectedCategoryObj ? t(selectedCategoryObj.categoryKey) : null}
          </bds-typo>
          <ul>
            {filteredItems.map((item, index) => (
              <li key={index}>
                <bds-typo>{item}</bds-typo>
              </li>
            ))}
          </ul>
        </bds-grid>
      </bds-card-content>
    </bds-card>
  );
};

const THEMES = [
  { id: 1, nameKey: 'lightTheme', class: 'light' },
  { id: 2, nameKey: 'darkTheme', class: 'dark' },
];

export const ThemeSelector = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [selectedTheme, setSelectedTheme] = useState(THEMES[0].class);

  const applyTheme = (themeClass) => {
    setSelectedTheme(themeClass);
  };

  useEffect(() => {
    const buttonGroup = document.getElementById('button-group-theme');
    if (buttonGroup) {
      buttonGroup.addEventListener('buttonSelected', (event) => {
        console.log('Selected button:', event.detail);
      });

      buttonGroup.activateButton(0);
    }
  }, []);

  return (
    <bds-card height="fit-content" width="500px">
      <bds-card-header align="center">
        <bds-card-title text={t('selectTheme')}></bds-card-title>
      </bds-card-header>
      <bds-card-content>
        <bds-button-group id="button-group-theme">
          {THEMES.map((theme) => (
            <bds-button
              key={theme.id}
              onClick={() => applyTheme(theme.class)}
              variant={theme.class === selectedTheme ? 'solid' : 'outline'}
            >
              {t(theme.nameKey)}
            </bds-button>
          ))}
        </bds-button-group>
        <bds-theme-provider theme={selectedTheme}>
          <bds-paper>
            <bds-grid direction="column" margin="y-4" padding="2">
              <bds-typo variant="fs-24" bold="bold">
                {t('themedHeading')}
              </bds-typo>
              <bds-typo>{t('themedDescription')}</bds-typo>
            </bds-grid>
          </bds-paper>
        </bds-theme-provider>
      </bds-card-content>
    </bds-card>
  );
};

const OPTIONS = [
  { id: 1, labelKey: 'optionA' },
  { id: 2, labelKey: 'optionB' },
  { id: 3, labelKey: 'optionC' },
  { id: 4, labelKey: 'optionD' },
];

export const MultiSelectButtonGroup = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [selectedOptions, setSelectedOptions] = useState(new Set());

  const toggleOption = (optionId) => {
    const newSelectedOptions = new Set(selectedOptions);
    if (newSelectedOptions.has(optionId)) {
      newSelectedOptions.delete(optionId);
    } else {
      newSelectedOptions.add(optionId);
    }
    setSelectedOptions(newSelectedOptions);
  };

  return (
    <bds-card height="fit-content" width="500px">
      <bds-card-header align="center">
        <bds-card-title text={t('selectMultipleOptions')}></bds-card-title>
      </bds-card-header>
      <bds-card-content>
        <bds-button-group multiple={true}>
          {OPTIONS.map((option) => (
            <bds-button
              key={option.id}
              onClick={() => toggleOption(option.id)}
              variant={selectedOptions.has(option.id) ? 'solid' : 'outline'}
            >
              {t(option.labelKey)}
            </bds-button>
          ))}
        </bds-button-group>
        <div style={{ marginTop: '1rem' }}>
          <bds-typo bold="bold">{t('selectedOptions')}</bds-typo>
          <ul>
            {OPTIONS.filter((option) => selectedOptions.has(option.id)).map((option) => (
              <li key={option.id}>
                <bds-typo>{t(option.labelKey)}</bds-typo>
              </li>
            ))}
          </ul>
        </div>
      </bds-card-content>
    </bds-card>
  );
};
