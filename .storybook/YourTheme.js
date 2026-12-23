import { create } from 'storybook/theming/create';

const common = {
  fontBase: '"Figtree", sans-serif',
  fontCode: 'monospace',
  brandTitle: 'Uai Design System',
  brandUrl: './?path=/docs/welcome--welcome',
  brandImage: './blip-logo.svg',
  brandTarget: '_self',
};

export const lightTheme = create({ ...common, base: 'light' });
export const darkTheme = create({ ...common, base: 'dark', brandImage: './blip-logo-dark.svg' });