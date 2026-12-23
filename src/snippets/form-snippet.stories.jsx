import React from 'react';
import { translate, useStorybookLocale } from '../../.storybook/Localization';

export default {
  title: 'BDS Snippets/Form',
};

const COPY = {
  en: {
    signIn: 'Sign in',
    email: 'Email',
    password: 'Password',
    forgotPassword: 'Forgot my password',
    signUp: 'Sign up',
    overview: 'Overview',
    checkbox1: 'Checkbox label 1',
    checkbox2: 'Checkbox label 2',
    checkbox3: 'Checkbox label 3',
    input: 'Input',
    phoneNumber: 'Phone Number',
    uploadSubtitle: 'Upload description, only one file',
    uploadTitle: 'Uploader title',
    radioGroup: 'Radio group',
    radio1: 'Radio 1',
    radio2: 'Radio 2',
    fullName: 'Full name',
    textarea: 'Input textarea',
    submit: 'Submit',
  },
  'pt-BR': {
    signIn: 'Entrar',
    email: 'E-mail',
    password: 'Senha',
    forgotPassword: 'Esqueci minha senha',
    signUp: 'Cadastrar',
    overview: 'Visão geral',
    checkbox1: 'Rótulo do checkbox 1',
    checkbox2: 'Rótulo do checkbox 2',
    checkbox3: 'Rótulo do checkbox 3',
    input: 'Campo de texto',
    phoneNumber: 'Telefone',
    uploadSubtitle: 'Descrição do upload, apenas um arquivo',
    uploadTitle: 'Título do uploader',
    radioGroup: 'Grupo de opções',
    radio1: 'Opção 1',
    radio2: 'Opção 2',
    fullName: 'Nome completo',
    textarea: 'Área de texto',
    submit: 'Enviar',
  },
  es: {
    signIn: 'Iniciar sesión',
    email: 'Correo electrónico',
    password: 'Contraseña',
    forgotPassword: 'Olvidé mi contraseña',
    signUp: 'Registrarse',
    overview: 'Resumen',
    checkbox1: 'Etiqueta de casilla 1',
    checkbox2: 'Etiqueta de casilla 2',
    checkbox3: 'Etiqueta de casilla 3',
    input: 'Campo de texto',
    phoneNumber: 'Número de teléfono',
    uploadSubtitle: 'Descripción de la carga, solo un archivo',
    uploadTitle: 'Título del cargador',
    radioGroup: 'Grupo de opciones',
    radio1: 'Opción 1',
    radio2: 'Opción 2',
    fullName: 'Nombre completo',
    textarea: 'Área de texto',
    submit: 'Enviar',
  },
};

export const BasicForm = (args) => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  return (
    <form>
      <bds-paper width="500px">
        <bds-grid padding="3" direction="column" gap="1">
          <bds-typo variant="fs-24" bold="bold">
            {t('signIn')}
          </bds-typo>
          <bds-input label={t('email')}></bds-input>
          <bds-input label={t('password')}></bds-input>
          <bds-checkbox label={t('forgotPassword')}></bds-checkbox>
          <bds-grid justify-content="flex-end" padding="t-2">
            <bds-button>{t('signUp')}</bds-button>
          </bds-grid>
        </bds-grid>
      </bds-paper>
    </form>
  );
};

export const ComplexForm = (args) => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  return (
    <form>
      <bds-grid padding="3" direction="column" gap="2">
        <bds-typo variant="fs-24" bold="bold">
          {t('overview')}
        </bds-typo>
        <bds-checkbox label={t('checkbox1')}></bds-checkbox>
        <bds-checkbox label={t('checkbox2')}></bds-checkbox>
        <bds-checkbox label={t('checkbox3')}></bds-checkbox>
        <bds-input label={t('input')}></bds-input>
        <bds-input-phone-number label={t('phoneNumber')} value="" />
        <bds-upload language="pt_BR" subtitle={t('uploadSubtitle')} title-name={t('uploadTitle')} />
        <bds-radio-group>
          <bds-grid direction="column" gap="2">
            <bds-typo bold="bold">{t('radioGroup')}</bds-typo>
            <bds-radio label={t('radio1')} value="radio1" />
            <bds-radio label={t('radio2')} value="radio2" />
          </bds-grid>
        </bds-radio-group>
        <bds-select placeholder={t('fullName')}>
          <bds-select-option value="1">Millie Bobby</bds-select-option>
          <bds-select-option value="2">Finn Wolfhard</bds-select-option>
          <bds-select-option value="3">David Harbour</bds-select-option>
          <bds-select-option value="4">Gaten Matarazzo</bds-select-option>
          <bds-select-option value="5">Caleb McLaughlin</bds-select-option>
          <bds-select-option value="6">Noah Schnapp</bds-select-option>
        </bds-select>
        <bds-input rows="4" is-textarea label={t('textarea')}></bds-input>
        <bds-grid justify-content="flex-end" padding="t-2">
          <bds-button type="submit">{t('submit')}</bds-button>
        </bds-grid>
      </bds-grid>
    </form>
  );
};
