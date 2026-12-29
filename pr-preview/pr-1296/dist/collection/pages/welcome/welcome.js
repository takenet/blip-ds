import React, { useState, useEffect } from 'react';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import './welcome.css';

const messages = {
  en: {
    smart: 'Being Blip means being smart!',
    sleep: 'You went to sleep',
    service: "Your customer service didn't!",
    conversations: 'where conversations',
    results: 'drive results',
    npm: 'View on NPM',
  },
  'pt-BR': {
    smart: 'Inteligente é ser Blip!',
    sleep: 'Você foi dormir',
    service: 'Seu atendimento não!',
    conversations: 'onde as conversas',
    results: 'geram resultados',
    npm: 'Ver no NPM',
  },
  es: {
    smart: '¡Ser Blip es ser inteligente!',
    sleep: 'Te fuiste a dormir',
    service: '¡Tu atención no!',
    conversations: 'donde las conversaciones',
    results: 'generan resultados',
    npm: 'Ver en NPM',
  },
};

const PACKAGES_CONFIG = [
  { name: 'blip-ds', preferredTag: 'rc' },
  { name: 'blip-tokens', preferredTag: 'latest' },
  { name: 'blip-ds-react', preferredTag: 'rc' },
];

const REPOSITORY_CARDS = [
  {
    label: 'GitHub',
    href: 'https://github.com/takenet/blip-ds',
    icon: 'github',
  },
  {
    label: 'Components',
    href: 'https://www.figma.com/design/4H8ECPPE83nfyLcIvhz9I5/UAI-Core---Components?node-id=0-1',
    icon: 'figma',
  },
  {
    label: 'Tokens',
    href: 'https://www.figma.com/design/xNgjSCmKfbgd3ed5mIPdHo/UAI-Design-Tokens?node-id=0-1',
    icon: 'figma',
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

const GitHubIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="#181717" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const FigmaIcon = () => (
  <svg width="20" height="30" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M19 28.5A9.5 9.5 0 1 1 38 28.5A9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE" />
    <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19V47.5A9.5 9.5 0 1 1 0 47.5Z" fill="#0ACF83" />
    <path d="M19 0V19H28.5A9.5 9.5 0 1 0 28.5 0H19Z" fill="#FF7262" />
    <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E" />
    <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const resolveDistTagVersion = (tags, preferredTag) => {
  if (!tags || typeof tags !== 'object') return '';
  if (preferredTag === 'rc') {
    const latest = tags.latest || '';
    const isLatestV2 = latest.startsWith('2.') && !latest.includes('-');
    return isLatestV2 ? latest : tags.rc || latest;
  }
  return tags.latest || tags.rc || '';
};

const formatVersionLabel = (version) => {
  if (!version) return '';
  return version.startsWith('v') ? version : `v${version}`;
};

export const Welcome = () => {
  const locale = useStorybookLocale();
  const text = (key) => translate(messages, key, locale);
  const [packages, setPackages] = useState({
    'blip-ds': '',
    'blip-tokens': '',
    'blip-ds-react': '',
  });

  useEffect(() => {
    let active = true;

    const loadVersions = async () => {
      const next = { 'blip-ds': '', 'blip-tokens': '', 'blip-ds-react': '' };

      await Promise.all(
        PACKAGES_CONFIG.map(async ({ name, preferredTag }) => {
          try {
            const response = await fetch(`https://data.jsdelivr.com/v1/packages/npm/${name}`);
            if (!response.ok) return;
            const payload = await response.json();
            next[name] = resolveDistTagVersion(payload && payload.tags, preferredTag);
          } catch (_) {
            // Fallback handled below
          }
        })
      );

      if (!next['blip-ds'] || !next['blip-ds-react']) {
        try {
          const response = await fetch('https://api.github.com/repos/takenet/blip-ds/releases');
          if (response.ok) {
            const data = await response.json();
            if (Array.isArray(data)) {
              if (!next['blip-ds']) {
                const match = data.find((release) => release.name && release.name.startsWith('blip-ds@'));
                if (match) next['blip-ds'] = match.name.replace('blip-ds@', '').replace(/^v/, '');
              }
              if (!next['blip-ds-react']) {
                const match = data.find((release) => release.name && release.name.startsWith('blip-ds-react@'));
                if (match) next['blip-ds-react'] = match.name.replace('blip-ds-react@', '').replace(/^v/, '');
              }
            }
          }
        } catch (_) {
          // Keep gracefully empty if offline
        }
      }

      if (active) {
        setPackages(next);
      }
    };

    loadVersions();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="welcome__container" lang={locale}>
      {/* Animated Background Pulse Shapes + Aligned AI Message Cards */}
      <div className="welcome__pulse-layer" aria-hidden="true">
        <div className="welcome__pulse-stage">
          <svg
            className="welcome__pulse-svg"
            viewBox="0 0 1437 1279"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMaxYMax meet"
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
              <path d="M2080.17 1278.8L2083.32 1279.18C2083.32 1695.5 1856.78 1854.77 1435.11 1854.77C1403.69 1854.77 1373.32 1853.89 1344.08 1852.07C1282.74 1848.29 1226.24 1840.45 1174.69 1828.14C1059.32 1800.65 968.728 1750.95 904.193 1674.86C826.645 1583.44 786.739 1453.9 786.739 1279.06C786.739 862.629 1013.05 703.23 1435.11 703.23C1857.17 703.23 2083.32 862.629 2083.32 1278.8H2080.17Z" fill="url(#welcomePulseGradInner)" />
            </g>
            <g className="welcome__pulse-shape welcome__pulse-shape--2">
              <path d="M2473.82 1278.68L2478.89 1279.3C2478.89 1949.85 2114.12 2206.38 1435.16 2206.38C1384.56 2206.38 1335.67 2204.96 1288.59 2202.03C1189.82 2195.95 1098.85 2183.32 1015.84 2163.49C830.076 2119.22 684.206 2039.17 580.293 1916.61C455.428 1769.35 391.171 1560.71 391.171 1279.09C391.171 608.357 755.576 351.615 1435.16 351.615C2114.74 351.615 2478.89 608.356 2478.89 1278.68H2473.82Z" fill="url(#welcomePulseGradMiddle)" />
            </g>
            <g className="welcome__pulse-shape welcome__pulse-shape--3">
              <path d="M2867.47 1278.55L2874.45 1279.41C2874.45 2204.2 2372.23 2558 1437.4 2558C1367.74 2558 1300.42 2556.04 1235.6 2552C1099.62 2543.61 974.356 2526.19 860.064 2498.84C604.303 2437.78 403.462 2327.38 260.391 2158.35C88.471 1955.27 0 1667.52 0 1279.12C0 354.085 501.727 0 1437.4 0C2373.08 0 2874.45 354.084 2874.45 1278.55H2867.47Z" fill="url(#welcomePulseGradOuter)" />
            </g>
          </svg>

          <div className="welcome__cards">
            <div className="welcome__card welcome__card--upper">
              <div className="welcome__card-icon">
                <AiSparkleIcon />
              </div>
              <div className="welcome__card-bubble">
                {text('smart')}
              </div>
            </div>
            <div className="welcome__card welcome__card--top">
              <div className="welcome__card-icon">
                <AiSparkleIcon />
              </div>
              <div className="welcome__card-bubble">
                {text('sleep')}
                <br />
                {text('service')}
              </div>
            </div>
            <div className="welcome__card welcome__card--bottom">
              <div className="welcome__card-icon">
                <AiSparkleIcon />
              </div>
              <div className="welcome__card-bubble">
                {text('conversations')}
                <br />
                {text('results')}
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="welcome__content">
        <div className="welcome__top">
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
          <h1 className="welcome__title">UAI Design System</h1>

          {/* Package Cards Grid */}
          <div className="welcome__packages">
            {PACKAGES_CONFIG.map(({ name }) => {
              const version = packages[name];
              const cleanVersion = version ? version.replace(/^v/, '') : '';
              const npmUrl = cleanVersion
                ? `https://www.npmjs.com/package/${name}/v/${cleanVersion}`
                : `https://www.npmjs.com/package/${name}`;

              return (
                <a
                  key={name}
                  className="welcome__package-card"
                  href={npmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="welcome__package-header">
                    <h2 className="welcome__package-name">{name}</h2>
                    {version && <span className="welcome__package-version">{formatVersionLabel(version)}</span>}
                  </div>
                  <span className="welcome__package-link">{text('npm')}</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Repository & Figma Cards */}
        <div className="welcome__repo-cards">
          {REPOSITORY_CARDS.map((card) => (
            <a
              key={card.label}
              className="welcome__repo-card"
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="welcome__repo-icon">
                {card.icon === 'github' ? <GitHubIcon /> : <FigmaIcon />}
              </span>
              <span className="welcome__repo-footer">
                <span className="welcome__repo-label">{card.label}</span>
                <span className="welcome__repo-arrow">
                  <ChevronRightIcon />
                </span>
              </span>
            </a>
          ))}
        </div>
      </main>
    </div>
  );
};
