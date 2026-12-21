import React, { useState, useEffect } from 'react';
import bg from './welcome-bg.jpg';
import './welcome.css';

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

const AiSparkleIcon = () => (
  <svg width="22" height="23" viewBox="0 0 37.1912 38.8818" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M18.5991 0L18.5851 0.0934408V0C5.1449 0 0 6.79349 0 19.4357C0 32.0779 5.1449 38.8818 18.5956 38.8818C32.0463 38.8818 37.1912 32.0952 37.1912 19.4357C37.1912 6.77619 32.0463 0 18.5991 0ZM26.8486 20.0379L24.8224 20.7854C22.5635 21.6125 20.791 23.3706 19.9629 25.5924L19.2123 27.6135C19.0009 28.1741 18.1974 28.1741 17.986 27.6135L17.2319 25.5924C16.4038 23.3706 14.6277 21.616 12.3759 20.7854L10.3497 20.0379C9.78235 19.8302 9.78235 19.0446 10.3497 18.837L12.3759 18.0894C14.6312 17.2623 16.4073 15.5077 17.2319 13.2859L17.986 11.2648C18.1974 10.7042 19.0009 10.7042 19.2123 11.2648L19.9629 13.2859C20.7945 15.5077 22.5671 17.2589 24.8224 18.0894L26.8486 18.837C27.4124 19.0446 27.4124 19.8302 26.8486 20.0379Z"
      fill="#AFFBA4"
    />
  </svg>
);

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
        backgroundImage: `url(${bg})`,
      }}
    >
      {/* Animated Background Pulse Shapes */}
      <div className="welcome__pulse-layer" aria-hidden="true">
        <svg
          className="welcome__pulse-svg"
          viewBox="0 0 1437 1279"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMaxYMax slice"
        >
          <defs>
            <linearGradient id="welcomePulseGradOuter" x1="2912.79" y1="1279" x2="-38.3354" y2="1279" gradientUnits="userSpaceOnUse">
              <stop offset="0.6" stopColor="#0080FF" stopOpacity="0" />
              <stop offset="0.9" stopColor="#0080FF" stopOpacity="0.4" />
              <stop offset="1" stopColor="#0080FF" />
            </linearGradient>
            <linearGradient id="welcomePulseGradMiddle" x1="2506.73" y1="1279" x2="363.328" y2="1279" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0080FF" stopOpacity="0" />
              <stop offset="0.9" stopColor="#0080FF" stopOpacity="0.4" />
              <stop offset="1" stopColor="#0080FF" />
            </linearGradient>
            <linearGradient id="welcomePulseGradInner" x1="2100.61" y1="1279" x2="769.447" y2="1279" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0080FF" stopOpacity="0" />
              <stop offset="0.9" stopColor="#0080FF" stopOpacity="0.4" />
              <stop offset="1" stopColor="#0080FF" />
            </linearGradient>
          </defs>
          <g className="welcome__pulse-shape welcome__pulse-shape--1">
            <path d="M2080.17 1278.8L2083.32 1279.18C2083.32 1695.5 1856.78 1854.77 1435.11 1854.77C1403.69 1854.77 1373.32 1853.89 1344.08 1852.07C1282.74 1848.29 1226.24 1840.45 1174.69 1828.14C1059.32 1800.65 968.728 1750.95 904.193 1674.86C826.645 1583.44 786.739 1453.9 786.739 1279.06C786.739 862.629 1013.05 703.23 1435.11 703.23C1857.17 703.23 2083.32 862.629 2083.32 1278.8H2080.17Z" fill="url(#welcomePulseGradInner)" fillOpacity="0.5" />
          </g>
          <g className="welcome__pulse-shape welcome__pulse-shape--2">
            <path d="M2473.82 1278.68L2478.89 1279.3C2478.89 1949.85 2114.12 2206.38 1435.16 2206.38C1384.56 2206.38 1335.67 2204.96 1288.59 2202.03C1189.82 2195.95 1098.85 2183.32 1015.84 2163.49C830.076 2119.22 684.206 2039.17 580.293 1916.61C455.428 1769.35 391.171 1560.71 391.171 1279.09C391.171 608.357 755.576 351.615 1435.16 351.615C2114.74 351.615 2478.89 608.356 2478.89 1278.68H2473.82Z" fill="url(#welcomePulseGradMiddle)" fillOpacity="0.5" />
          </g>
          <g className="welcome__pulse-shape welcome__pulse-shape--3">
            <path d="M2867.47 1278.55L2874.45 1279.41C2874.45 2204.2 2372.23 2558 1437.4 2558C1367.74 2558 1300.42 2556.04 1235.6 2552C1099.62 2543.61 974.356 2526.19 860.064 2498.84C604.303 2437.78 403.462 2327.38 260.391 2158.35C88.471 1955.27 0 1667.52 0 1279.12C0 354.085 501.727 0 1437.4 0C2373.08 0 2874.45 354.084 2874.45 1278.55H2867.47Z" fill="url(#welcomePulseGradOuter)" fillOpacity="0.4" />
          </g>
        </svg>
      </div>

      {/* Decorative AI Message Cards */}
      <div className="welcome__cards" aria-hidden="true">
        <div className="welcome__card welcome__card--top">
          <div className="welcome__card-icon">
            <AiSparkleIcon />
          </div>
          <div className="welcome__card-bubble">
            Você foi dormir
            <br />
            Seu atendimento não!
          </div>
        </div>
        <div className="welcome__card welcome__card--bottom">
          <div className="welcome__card-icon">
            <AiSparkleIcon />
          </div>
          <div className="welcome__card-bubble">
            where conversations
            <br />
            drive results
          </div>
        </div>
      </div>

      <bds-grid height="100%" className="welcome__content">
        <bds-grid align-items="flex-start" margin="t-6">
          <bds-grid direction="column" padding="l-6">
            {/* Pulsing blip.ai Brand Pill */}
            <div className="welcome__brand-pill">
              <span className="welcome__brand-pill-ring welcome__brand-pill-ring--outer" aria-hidden="true" />
              <span className="welcome__brand-pill-ring welcome__brand-pill-ring--inner" aria-hidden="true" />
              <a
                className="welcome__brand-pill-core"
                href="https://www.blip.ai"
                target="_blank"
                rel="noopener noreferrer"
              >
                blip.ai
              </a>
            </div>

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
