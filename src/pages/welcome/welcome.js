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
          viewBox="0 0 1599 1537"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMaxYMid slice"
        >
          <defs>
            <filter id="welcomePulseBlur" x="850" y="283" width="1308" height="1357" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feGaussianBlur stdDeviation="80" />
            </filter>
            <linearGradient id="welcomePulseGrad1" x1="598.155" y1="658.307" x2="2413.48" y2="1273.91" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0080FF" />
              <stop offset="0.2" stopColor="#0080FF" stopOpacity="0.3" />
              <stop offset="0.4" stopColor="#0080FF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="welcomePulseGrad2" x1="305.141" y1="561.806" x2="2696.75" y2="1383.22" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0080FF" />
              <stop offset="0.2" stopColor="#0080FF" stopOpacity="0.3" />
              <stop offset="0.35" stopColor="#0080FF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="welcomePulseGrad3" x1="0" y1="480.045" x2="2974.07" y2="1542.16" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0080FF" />
              <stop offset="0.1" stopColor="#0080FF" stopOpacity="0.3" />
              <stop offset="0.25" stopColor="#0080FF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g className="welcome__pulse-shape welcome__pulse-shape--1" filter="url(#welcomePulseBlur)">
            <path d="M1188.01 1192.79C1118.74 1093.94 1053.01 932.224 1080.82 811.227C1104.4 709.376 1177.49 641.515 1262.25 587.729C1489.94 443.292 1674.49 495.921 1816.43 723.365C1885.33 837.375 1955.49 966.47 1930.01 1105.45C1913.44 1195.92 1845.62 1271.35 1770.99 1320.58C1678.77 1381.41 1563.63 1435.12 1450.4 1411.22C1327.89 1385.37 1253.18 1290.89 1188.01 1192.79Z" fill="#00295B" fillOpacity="0.2" />
          </g>
          <g className="welcome__pulse-shape welcome__pulse-shape--2">
            <path d="M995.476 1338.93C883.498 1179.12 777.248 917.7 822.253 722.079C860.407 557.411 978.612 447.682 1115.67 360.705C1483.89 127.134 1782.29 212.172 2011.76 579.842C2123.13 764.143 2236.54 972.831 2195.31 1197.53C2168.49 1343.78 2058.81 1465.75 1938.11 1545.37C1788.99 1643.73 1602.79 1730.59 1419.7 1691.99C1221.61 1650.22 1100.83 1497.49 995.476 1338.93Z" fill="url(#welcomePulseGrad1)" fillOpacity="0.6" />
          </g>
          <g className="welcome__pulse-shape welcome__pulse-shape--3">
            <path d="M827.544 1456.62C680.17 1246.61 540.828 902.706 601.224 644.809C652.421 427.718 809.24 282.64 990.895 167.448C1478.91 -141.891 1873.16 -31.2081 2174.98 452.102C2321.44 694.385 2470.49 968.786 2414.96 1264.97C2378.83 1457.75 2233.24 1618.92 2073.26 1724.33C1875.6 1854.57 1628.96 1969.84 1386.99 1919.81C1125.21 1865.68 966.161 1665.03 827.544 1456.62Z" fill="url(#welcomePulseGrad2)" fillOpacity="0.6" />
          </g>
          <g className="welcome__pulse-shape welcome__pulse-shape--4">
            <path d="M645.745 1585.82C463.01 1326.63 292.172 900.827 371.65 579.312C439.002 308.665 638.368 126.159 868.602 -19.5121C1487.12 -410.704 1981.99 -278.325 2355.52 318.669C2536.67 618.007 2720.66 957.25 2646.8 1326.32C2598.74 1566.53 2413.29 1768.89 2210.48 1902.12C1959.89 2066.71 1647.85 2213.34 1343.89 2154.35C1015.03 2090.54 817.478 1843.14 645.745 1585.82Z" fill="url(#welcomePulseGrad3)" fillOpacity="0.6" />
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
