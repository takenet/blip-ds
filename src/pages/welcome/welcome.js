import React, { useState, useEffect } from 'react';
import bg from './welcome-bg.jpg';
import blipLogo from './blip-logo-white.svg';

const FONT_FAMILY = "'Figtree', sans-serif";

const REPOSITORY_LINKS = [
  {
    label: 'GitHub Repository',
    href: 'https://github.com/takenet/blip-ds',
  },
  {
    label: 'UAI Core Components',
    href: 'https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=0-1&p=f&t=ealZyoR92AcIgzve-11',
  },
  {
    label: 'UAI Tokens',
    href: 'https://www.figma.com/design/xNgjSCmKfbgd3ed5mIPdHo/UAI-Design-Tokens?node-id=0-1&p=f&t=HxHWzXDPBBQ61dHe-11',
  },
];

export const Welcome = () => {
  const [packages, setPackages] = useState({
    'blip-ds': '',
    'blip-ds-react': ''
  });

  useEffect(() => {
    fetch('https://api.github.com/repos/takenet/blip-ds/releases')
      .then((response) => response.json())
      .then((data) => {
        if (!Array.isArray(data)) return;
        const blipDsReleases = data.filter((release) => release.name.startsWith('blip-ds@'));
        const blipDsReactReleases = data.filter((release) => release.name.startsWith('blip-ds-react@'));
        
        const latestBlipDs = blipDsReleases.length > 0 ? blipDsReleases[0].name.replace('blip-ds@', '') : '';
        const latestBlipDsReact = blipDsReactReleases.length > 0 ? blipDsReactReleases[0].name.replace('blip-ds-react@', '') : '';
        
        setPackages({
          'blip-ds': latestBlipDs,
          'blip-ds-react': latestBlipDsReact
        });
      })
      .catch(() => {});
  }, []);
  return (
    <div
      className="welcome__container"
      style={{
        background: `url(${bg}) no-repeat center center fixed`,
        backgroundSize: 'cover',
        minHeight: '100vh',
        width: '100vw',
        position: 'absolute',
        top: '0',
        left: '0',
        overflowY: 'auto',
        boxSizing: 'border-box',
        paddingBottom: '48px',
        fontFamily: FONT_FAMILY,
      }}
    >
      <bds-grid height="100%">
        <bds-grid align-items="flex-start" margin="t-6">
          <bds-grid direction="column" padding="l-6">
            {/* Blip Brand Logo */}
            <img
              src={blipLogo}
              alt="Blip"
              style={{
                height: '38px',
                width: 'auto',
                display: 'block',
                alignSelf: 'flex-start',
                marginBottom: '20px',
              }}
            />

            {/* Main Title */}
            <h1 style={{ color: '#fff', fontSize: '64px', fontFamily: FONT_FAMILY, fontWeight: '700', margin: '0 0 24px 0', lineHeight: '1.1' }}>
              UAI Design System
            </h1>
            
            {/* Package Grid */}
            <bds-grid direction="row" gap="4" margin="b-4">
              {/* blip-ds package */}
              <bds-grid direction="column" gap="1">
                <h3 style={{ color: '#fff', fontSize: '28px', fontFamily: FONT_FAMILY, fontWeight: '600', margin: 0 }}>
                  blip-ds
                </h3>
                <p style={{ color: '#E6F4FF', fontSize: '20px', fontFamily: FONT_FAMILY, fontWeight: '400', margin: '8px 0' }}>
                  {packages['blip-ds']}
                </p>
                {packages['blip-ds'] && (
                  <bds-grid padding="t-1" gap="1" align-items="center">
                    <a
                      style={{ color: '#E6F4FF', textDecoration: 'none', fontFamily: FONT_FAMILY, fontSize: '14px', fontWeight: '500' }}
                      href={`https://www.npmjs.com/package/blip-ds/v/${packages['blip-ds'].replace(/^v/, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View on NPM
                    </a>
                    <bds-icon style={{ color: '#E6F4FF' }} name="arrow-right" size="small"></bds-icon>
                  </bds-grid>
                )}
              </bds-grid>
              
              {/* blip-ds-react package */}
              <bds-grid direction="column" gap="1">
                <h3 style={{ color: '#fff', fontSize: '28px', fontFamily: FONT_FAMILY, fontWeight: '600', margin: 0 }}>
                  blip-ds-react
                </h3>
                <p style={{ color: '#E6F4FF', fontSize: '20px', fontFamily: FONT_FAMILY, fontWeight: '400', margin: '8px 0' }}>
                  {packages['blip-ds-react']}
                </p>
                {packages['blip-ds-react'] && (
                  <bds-grid padding="t-1" gap="1" align-items="center">
                    <a
                      style={{ color: '#E6F4FF', textDecoration: 'none', fontFamily: FONT_FAMILY, fontSize: '14px', fontWeight: '500' }}
                      href={`https://www.npmjs.com/package/blip-ds-react/v/${packages['blip-ds-react'].replace(/^v/, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View on NPM
                    </a>
                    <bds-icon style={{ color: '#E6F4FF' }} name="arrow-right" size="small"></bds-icon>
                  </bds-grid>
                )}
              </bds-grid>
            </bds-grid>

            {/* Links Section */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                flexWrap: 'wrap',
                gap: '16px 32px',
                marginTop: '32px',
              }}
            >
              {REPOSITORY_LINKS.map((link) => (
                <a
                  key={link.label}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                    fontFamily: FONT_FAMILY,
                    fontSize: '16px',
                    fontWeight: '500',
                  }}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                  <bds-icon style={{ color: '#FFFFFF' }} name="arrow-right"></bds-icon>
                </a>
              ))}
            </div>

            {/* Keyboard Shortcuts Guide */}
            <bds-grid direction="column" gap="1" margin="t-6" padding="t-4" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.3)' }}>
              <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '14px', fontFamily: FONT_FAMILY, fontWeight: '600', margin: '0 0 8px 0' }}>
                Keyboard Shortcuts:
              </p>
              <p style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '12px', fontFamily: FONT_FAMILY, margin: '2px 0' }}>
                Press <kbd style={{ background: 'rgba(255,255,255,0.2)', padding: '2px 6px', borderRadius: '4px', fontFamily: 'monospace' }}>F</kbd> to toggle sidebar
              </p>
              <p style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '12px', fontFamily: FONT_FAMILY, margin: '2px 0' }}>
                Press <kbd style={{ background: 'rgba(255,255,255,0.2)', padding: '2px 6px', borderRadius: '4px', fontFamily: 'monospace' }}>T</kbd> to toggle topbar
              </p>
            </bds-grid>
          </bds-grid>
        </bds-grid>
      </bds-grid>
    </div>
  );
};
