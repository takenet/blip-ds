import React from 'react';
import { translate, useStorybookLocale } from '../../.storybook/Localization';

export default {
  title: 'BDS Snippets/Selects',
};

const COPY = {
  en: {
    fullName: 'Full name',
    clickToSelectPrefix: 'Click here to select',
  },
  'pt-BR': {
    fullName: 'Nome completo',
    clickToSelectPrefix: 'Clique aqui para selecionar',
  },
  es: {
    fullName: 'Nombre completo',
    clickToSelectPrefix: 'Haz clic aquí para seleccionar a',
  },
};

export const BasicSelect = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  return (
    <bds-select placeholder={t('fullName')}>
      <bds-select-option value="1">Millie Bobby</bds-select-option>
      <bds-select-option value="2">Finn Wolfhard</bds-select-option>
      <bds-select-option value="3">David Harbour</bds-select-option>
      <bds-select-option value="4">Gaten Matarazzo</bds-select-option>
      <bds-select-option value="5">Caleb McLaughlin</bds-select-option>
      <bds-select-option value="6">Noah Schnapp</bds-select-option>
    </bds-select>
  );
};

export const SelectDescription = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  return (
    <bds-select placeholder={t('fullName')}>
      <bds-select-option title-text="Millie Bobby" value="1">
        {`${t('clickToSelectPrefix')} Millie Bobby`}
      </bds-select-option>
      <bds-select-option title-text="Finn Wolfhard" value="2">
        {`${t('clickToSelectPrefix')} Finn Wolfhard`}
      </bds-select-option>
      <bds-select-option title-text="David Harbour" value="3">
        {`${t('clickToSelectPrefix')} David Harbour`}
      </bds-select-option>
      <bds-select-option title-text="Gaten Matarazzo" value="4">
        {`${t('clickToSelectPrefix')} Gaten Matarazzo`}
      </bds-select-option>
      <bds-select-option title-text="Caleb McLaughlin" value="5">
        {`${t('clickToSelectPrefix')} Caleb McLaughlin`}
      </bds-select-option>
      <bds-select-option title-text="Noah Schnapp" value="6">
        {`${t('clickToSelectPrefix')} Noah Schnapp`}
      </bds-select-option>
    </bds-select>
  );
};

export const SelectWithIcon = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  return (
    <bds-select placeholder={t('fullName')}>
      <bds-select-option value="1">
        <bds-icon slot="input-left" theme="outline" name="blip-ideas" size="xxx-small"></bds-icon>
        Millie Bobby
      </bds-select-option>
      <bds-select-option value="2">
        <bds-icon slot="input-left" theme="outline" name="camera" size="xxx-small"></bds-icon>
        Finn Wolfhard
      </bds-select-option>
      <bds-select-option value="3">
        <bds-icon slot="input-left" theme="outline" name="cart-shop" size="xxx-small"></bds-icon>
        David Harbour
      </bds-select-option>
      <bds-select-option value="4">
        <bds-icon slot="input-left" theme="outline" name="builder-test-bot" size="xxx-small"></bds-icon>
        Gaten Matarazzo
      </bds-select-option>
      <bds-select-option value="5">
        <bds-icon slot="input-left" theme="outline" name="audio" size="xxx-small"></bds-icon>
        Caleb McLaughlin
      </bds-select-option>
      <bds-select-option value="6">
        <bds-icon slot="input-left" theme="outline" name="eye-open" size="xxx-small"></bds-icon>
        Noah Schnapp
      </bds-select-option>
    </bds-select>
  );
};

export const SelectStatus = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  return (
    <bds-select placeholder={t('fullName')}>
      <bds-select-option value="1" status="online">
        Millie Bobby
      </bds-select-option>
      <bds-select-option value="2" status="online">
        Finn Wolfhard
      </bds-select-option>
      <bds-select-option value="3" status="offline">
        David Harbour
      </bds-select-option>
      <bds-select-option value="4" status="online">
        Gaten Matarazzo
      </bds-select-option>
      <bds-select-option value="5" status="offline">
        Caleb McLaughlin
      </bds-select-option>
      <bds-select-option value="6" status="offline">
        Noah Schnapp
      </bds-select-option>
    </bds-select>
  );
};

export const CompleteSelectOption = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  return (
    <bds-select placeholder={t('fullName')}>
      <bds-select-option title-text="Millie Bobby" value="1" status="online">
        <bds-icon slot="input-left" theme="outline" name="blip-ideas" size="medium"></bds-icon>
        {`${t('clickToSelectPrefix')} Millie Bobby`}
      </bds-select-option>
      <bds-select-option title-text="Finn Wolfhard" value="2" status="online">
        <bds-icon slot="input-left" theme="outline" name="camera" size="medium"></bds-icon>
        {`${t('clickToSelectPrefix')} Finn Wolfhard`}
      </bds-select-option>
      <bds-select-option title-text="David Harbour" value="3" status="offline">
        <bds-icon slot="input-left" theme="outline" name="cart-shop" size="medium"></bds-icon>
        {`${t('clickToSelectPrefix')} David Harbour`}
      </bds-select-option>
      <bds-select-option title-text="Gaten Matarazzo" value="4" status="online">
        <bds-icon slot="input-left" theme="outline" name="builder-test-bot" size="medium"></bds-icon>
        {`${t('clickToSelectPrefix')} Gaten Matarazzo`}
      </bds-select-option>
      <bds-select-option title-text="Caleb McLaughlin" value="5" status="offline">
        <bds-icon slot="input-left" theme="outline" name="audio" size="medium"></bds-icon>
        {`${t('clickToSelectPrefix')} Caleb McLaughlin`}
      </bds-select-option>
      <bds-select-option title-text="Noah Schnapp" value="6" status="offline">
        <bds-icon slot="input-left" theme="outline" name="eye-open" size="medium"></bds-icon>
        {`${t('clickToSelectPrefix')} Noah Schnapp`}
      </bds-select-option>
    </bds-select>
  );
};
