import React from 'react';
import DocumentationTemplate from './image.mdx';
import { BdsImage } from '../../../blip-ds-react/dist/components';

export default {
  id: 'bds-components-image',
  title: 'BDS Components/[deprecated] Image',
  tags: ['autodocs', '!manifest'],
  parameters: {
    docs: {
      page: DocumentationTemplate,
    },
  },
};

export const Properties = (args) => {
  const el = document.getElementsByClassName('sb-story');
  if (el.length !== 0) {
    el[0].style.width = '760px';
    el[0].style.display = 'flex';
    el[0].style.justifyContent = 'center';
  }
  return (
    <bds-image
      src={args.src}
      alt={args.alt}
      width={args.width}
      height={args.height}
      object-fit={args.objectFit}
      brightness={args.brightness}
    ></bds-image>
  );
};

Properties.args = {
  src: 'https://images.unsplash.com/photo-1434725039720-aaad6dd32dfe?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxleHBsb3JlLWZlZWR8NXx8fGVufDB8fHx8fA%3D%3D',
  alt: 'Example of a image',
  width: '300px',
  height: '200px',
  objectFit: 'cover',
  brightness: 1,
};

Properties.argTypes = {
  src: {
    table: {
      defaultValue: { summary: 'empty' },
    },

    control: 'text',
  },
  alt: {
    table: {
      defaultValue: { summary: 'empty' },
    },

    control: 'text',
  },
  width: {
    table: {
      defaultValue: { summary: 'empty' },
    },

    control: 'text',
  },
  height: {
    table: {
      defaultValue: { summary: 'empty' },
    },

    control: 'text',
  },
  objectFit: {
    table: {
      defaultValue: { summary: 'cover' },
    },
    options: ['fill', 'contain', 'cover', 'none', 'scale-down'],
    control: 'select',
  },
  brightness: {
    table: {
      defaultValue: { summary: 'empty' },
    },
    control: 'number',
  },
};

export const FrameworkReact = () => (
  <BdsImage
    src="https://images.unsplash.com/photo-1434725039720-aaad6dd32dfe?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxleHBsb3JlLWZlZWR8NXx8fGVufDB8fHx8fA%3D%3D"
    alt="Example of a image"
    width="300px"
    height="200px"
    objectFit="cover"
  ></BdsImage>
);
