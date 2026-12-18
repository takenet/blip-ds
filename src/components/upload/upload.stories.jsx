import React, { useEffect } from 'react';
import DocumentationTemplate from './upload.mdx';
import { BdsUpload } from '../../../blip-ds-react/dist/components';

export default {
  title: 'BDS Components/[deprecated] Upload',
  parameters: {
    docs: {
      page: DocumentationTemplate,
    },
  },
};

export const Properties = (args) => {
  return (
    <bds-upload
      title-name={args.titleName}
      subtitle={args.subtitle}
      accept={args.accept}
      error={args.error}
      language={args.language}
      multiple={args.multiple}
      show-list-preview={args.showListPreview}
    ></bds-upload>
  );
};
Properties.args = {
  accept: '',
  error: '',
  language: 'pt_BR',
  multiple: false,
  showListPreview: true,
  subtitle: 'Description uploades, only one file',
  titleName: 'Title uploader',
};

export const Methods = () => {
  const deleteItem = async (id) => {
    const inputUpload = document.getElementById(id);
    await inputUpload.deleteFile(0);
  };
  const deleteAllItens = async (id) => {
    const inputUpload = document.getElementById(id);
    await inputUpload.deleteAllFiles();
  };
  return (
    <bds-grid direction="column" gap="2">
      <bds-grid gap="2">
        <bds-upload
          id="upload"
          multiple
          title-name="Title uploader"
          subtitle="Description uploades, e.g.: can upload multiples files"
        ></bds-upload>
        <bds-button onClick={() => deleteItem('upload')}> Excluir Item </bds-button>
        <bds-button onClick={() => deleteAllItens('upload')}> Excluir todos os Itens </bds-button>
      </bds-grid>
    </bds-grid>
  );
};

export const Events = () => {
  useEffect(() => {
    const upload = document.getElementById('upload');
    upload.addEventListener('bdsUploadChange', () => {
      console.log('Evento bdsUploadChange funcionando');
    });
    upload.addEventListener('bdsUploadDelete', () => {
      console.log('Evento bdsUploadDelete funcionando');
    });
  });

  return (
    <bds-upload
      id="upload"
      multiple
      title-name="Title uploader"
      subtitle="Description uploades, e.g.: can upload multiples files"
    ></bds-upload>
  );
};

export const FrameworkReact = () => {
  return (
    <BdsUpload
      multiple
      error="There was an error attaching the file, please try again or select another file"
      titleName="Title uploader"
      subtitle="Description uploades, e.g.: only .jpg files at 10mb or less"
    ></BdsUpload>
  );
};
