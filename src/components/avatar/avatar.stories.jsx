import React, {useEffect} from 'react';
import DocumentationTemplate from './avatar.mdx';
import { BdsAvatar } from '../../../blip-ds-react/dist/components';

export default {
  title: 'BDS Components/[deprecated] Avatar Single',
  parameters: {
    docs: {
      page: DocumentationTemplate
    }
  },
};


export const Properties = (args) => {
  return (
    <bds-avatar name={args.name} thumbnail={args.thumbnail} open-upload={args.openUpload} size={args.size} color={args.color} upload={args.upload}></bds-avatar>
  );
};

Properties.argTypes = {
  name: {
    table: {
      defaultValue: { summary: 'empty' },
    },
    description: 'Set the user name.',
    control: 'text',
  },
  thumbnail: {
    table: {
      defaultValue: { summary: 'empty' },
    },
    description: 'Set the image URL or path.',
    control: 'text',
  },
  size: {
    table: {
      defaultValue: { summary: 'standard' },
    },
    description: 'Set the size of the avatar.',
    options: ['micro' ,'extra-small' , 'small' , 'standard' , 'large', 'extra-large' ],
    control: 'select',
  },
  color: {
    table: {
      defaultValue: { summary: 'colorLetter' },
    },
    description: 'Set the avatar background color.',
    options: ['colorLetter', 'system', 'success', 'warning', 'error', 'info', 'surface' ],
    control: 'select',
  },
  upload: {
    table: {
      defaultValue: { summary: 'false' },
    },
    description: 'Set whether the avatar is clickable.',
    control: 'boolean',
  },
  openUpload: {
    table: {
      defaultValue: { summary: 'false' },
    },
    description: 'Set whether clicking upload opens the file picker.',
    control: 'boolean',
  },
}

Properties.args = {
  name: "Michael Scott",
  size: "standard",
  color: "colorLetter",
  thumbnail:"",
  upload: false,
  openUpload: false,
}

export const Events = () => {
  useEffect(() => {
    const avatar = document.getElementById('avatar');
    avatar.addEventListener('bdsClickAvatar', () => {
      console.log('Evento Click funcionando');
    });
  });
  return (
    <bds-avatar id="avatar" name="Michael Scott" thumbnail="" size="standard" upload="true"></bds-avatar>
  );
};

export const FrameworkReact = () => (
    <BdsAvatar id="avatar" name="Michael Scott" thumbnail="" size="standard" upload="true"></BdsAvatar>
  )