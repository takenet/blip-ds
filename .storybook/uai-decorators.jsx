import React from 'react';
import { UaiThemeProvider } from '../blip-ds-react/dist/components';

export const withUaiTheme = ({ maxWidth, minHeight, style } = {}) => {
  const wrapperStyle = {
    ...(maxWidth || minHeight ? { width: '100%', boxSizing: 'border-box' } : {}),
    ...(maxWidth ? { maxWidth } : {}),
    ...(minHeight ? { minHeight } : {}),
    ...style,
  };
  const hasWrapper = Object.keys(wrapperStyle).length > 0;

  return (Story, context) => (
    <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'}>
      {hasWrapper ? (
        <div style={wrapperStyle}>
          <Story />
        </div>
      ) : (
        <Story />
      )}
    </UaiThemeProvider>
  );
};
