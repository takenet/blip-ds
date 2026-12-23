import React, { useState } from 'react';
import {
  UaiThemeProvider,
  UaiGrid,
  UaiCard,
  UaiIconBox,
  UaiIconButton,
  UaiSectionTitle,
  UaiProgressBar,
  UaiFilterBar,
  UaiSparkline,
  UaiBarChart,
  UaiLineChart,
  UaiTypo,
} from '../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../.storybook/Localization';

export default {
  id: 'uai-snippets-cards-e-analytics',
  title: 'Patterns & Snippets/Cards e Analytics',
  parameters: {
    layout: 'fullscreen',
  },
};

const COPY = {
  en: {
    seriesInvested: 'Amount invested',
    seriesConversations: 'Started conversations',
    seriesRevenue: 'Revenue',
    today: 'Today',
    barCartReactivation: 'Cart reactivation',
    barLaunch2026: '2026 Launch',
    barPostSaleRepurchase: 'Post-sale repurchase',
    barLoyaltyCoupon: 'Loyalty coupon',
    filterCampaign: 'Campaign',
    filterChannel: 'Channel',
    goalCartsHeading: 'Recover abandoned carts',
    goalCartsMoreAria: 'More options for cart recovery goal',
    goalCartsProgressAria: 'Recovered carts progress',
    goalCartsTarget: 'Goal: 1,000',
    goalPeriod: 'Period: 07/01/2026 to 07/31/2026',
    goalLeadsHeading: 'New leads',
    goalLeadsMoreAria: 'More options for new leads goal',
    goalLeadsProgressAria: 'New leads progress',
    goalLeadsTarget: 'Goal: 18,000',
    kpiInvestmentsTitle: 'Investments',
    kpiInvestmentsContext: 'in investments',
    kpiLeadsTitle: 'Engaged Leads (ROI)',
    kpiLeadsContext: 'leads reached',
    kpiRoasTitle: 'ROAS',
    kpiRoasContext: 'ad ROAS',
    kpiCacTitle: 'CAC',
    kpiCacContext: 'in CAC',
    moreOptionsOfPrefix: 'More options for',
    sparkRevenueHeading: 'Estimated revenue',
    sparkRevenueMoreAria: 'Estimated revenue options',
    sparkRevenueLabel: 'Positive estimated revenue trend',
    sparkRevenueContext: 'in estimated revenue',
    sparkEntryHeading: 'Entry rate',
    sparkEntryMoreAria: 'Entry rate options',
    sparkEntryLabel: 'Stable entry rate trend',
    sparkEntryFooter: '0% growth',
    sparkUsageHeading: 'System usage time',
    sparkUsageMoreAria: 'System usage time options',
    sparkUsageLabel: 'Fluctuation in system usage time',
    sparkUsageContext: 'in system usage rate',
    lineChartHeading: 'Time evolution',
    lineChartDescription: 'Weekly message volume',
    lineChartTooltip: 'Evolution',
    chartMoreAria: 'More chart options',
    barChartHeading: 'Top campaigns by ROI',
    barChartDescription: 'Campaigns with the highest return on investment in the period',
    helpDesc: 'Get answers about agent settings, integrations, and behaviors.',
    academyDesc: 'Learn to build high-performing journeys with practical, guided courses.',
    communityDesc: 'Exchange experiences with other Blippers and discover how to improve your results.',
    dragLeadsTitle: 'Engaged Leads',
    dragAdsTitle: 'Ads',
    dragConversationsTitle: 'Started conversations',
    dragNotePeriod: '+13% in period',
    dragNoteGoalProgress: 'Goal in progress',
    dragNoteAds: '+13% in ads',
    dragNoteWhatsapp: 'Official WhatsApp',
    dragIndicatorPrefix: 'Metric',
    dragAddedByPlus: 'Added via +',
    demandGenHeading: 'Demand generation',
    demandGenDescription: 'Understand how users interact and identify opportunities for demand generation.',
    lineChartMoreAria: 'More options for Time evolution',
  },
  'pt-BR': {
    seriesInvested: 'Valor investido',
    seriesConversations: 'Conversas iniciadas',
    seriesRevenue: 'Receita',
    today: 'Hoje',
    barCartReactivation: 'Reativação de carrinho',
    barLaunch2026: 'Lançamento 2026',
    barPostSaleRepurchase: 'Recompra pós-venda',
    barLoyaltyCoupon: 'Cupom fidelização',
    filterCampaign: 'Campanha',
    filterChannel: 'Canal',
    goalCartsHeading: 'Recuperar carrinhos abandonados',
    goalCartsMoreAria: 'Mais opções da meta de carrinhos',
    goalCartsProgressAria: 'Progresso de carrinhos recuperados',
    goalCartsTarget: 'Meta: 1.000',
    goalPeriod: 'Período: 01/07/2026 a 31/07/2026',
    goalLeadsHeading: 'Novos leads',
    goalLeadsMoreAria: 'Mais opções da meta de novos leads',
    goalLeadsProgressAria: 'Progresso de novos leads',
    goalLeadsTarget: 'Meta: 18.000',
    kpiInvestmentsTitle: 'Investimentos',
    kpiInvestmentsContext: 'de investimentos',
    kpiLeadsTitle: 'Leads Engajados (ROI)',
    kpiLeadsContext: 'leads atingidos',
    kpiRoasTitle: 'ROAS',
    kpiRoasContext: 'ROAS de anúncios',
    kpiCacTitle: 'CAC',
    kpiCacContext: 'no CAC',
    moreOptionsOfPrefix: 'Mais opções de',
    sparkRevenueHeading: 'Receita estimada',
    sparkRevenueMoreAria: 'Opções de Receita estimada',
    sparkRevenueLabel: 'Tendência positiva de receita estimada',
    sparkRevenueContext: 'de receita estimada',
    sparkEntryHeading: 'Taxa de entradas',
    sparkEntryMoreAria: 'Opções de Taxa de entradas',
    sparkEntryLabel: 'Tendência estável de taxa de entradas',
    sparkEntryFooter: '0% de crescimento',
    sparkUsageHeading: 'Tempo de uso do sistema',
    sparkUsageMoreAria: 'Opções de Tempo de uso',
    sparkUsageLabel: 'Oscilação em tempo de uso do sistema',
    sparkUsageContext: 'de taxa de uso do sistema',
    lineChartHeading: 'Evolução temporal',
    lineChartDescription: 'Volume semanal de mensagens',
    lineChartTooltip: 'Evolução',
    chartMoreAria: 'Mais opções do gráfico',
    barChartHeading: 'Top campanhas por ROI',
    barChartDescription: 'Campanhas com melhor retorno sobre investimento no período',
    helpDesc: 'Obtenha respostas sobre configurações de agentes, integrações e comportamentos.',
    academyDesc: 'Aprenda a criar jornadas de alto desempenho com cursos práticos e guiados.',
    communityDesc: 'Troque experiência com outros Blippers e descubra como melhorar seus resultados.',
    dragLeadsTitle: 'Leads Engajados',
    dragAdsTitle: 'Anúncios',
    dragConversationsTitle: 'Conversas iniciadas',
    dragNotePeriod: '+13% no período',
    dragNoteGoalProgress: 'Meta em andamento',
    dragNoteAds: '+13% em anúncios',
    dragNoteWhatsapp: 'WhatsApp oficial',
    dragIndicatorPrefix: 'Indicador',
    dragAddedByPlus: 'Adicionado pelo +',
    demandGenHeading: 'Geração de demanda',
    demandGenDescription: 'Entenda como os usuários interagem e identifique oportunidades para geração de demanda.',
    lineChartMoreAria: 'Mais opções de Evolução temporal',
  },
  es: {
    seriesInvested: 'Monto invertido',
    seriesConversations: 'Conversaciones iniciadas',
    seriesRevenue: 'Ingresos',
    today: 'Hoy',
    barCartReactivation: 'Reactivación de carrito',
    barLaunch2026: 'Lanzamiento 2026',
    barPostSaleRepurchase: 'Recompra posventa',
    barLoyaltyCoupon: 'Cupón de fidelización',
    filterCampaign: 'Campaña',
    filterChannel: 'Canal',
    goalCartsHeading: 'Recuperar carritos abandonados',
    goalCartsMoreAria: 'Más opciones de la meta de carritos',
    goalCartsProgressAria: 'Progreso de carritos recuperados',
    goalCartsTarget: 'Meta: 1.000',
    goalPeriod: 'Período: 01/07/2026 a 31/07/2026',
    goalLeadsHeading: 'Nuevos leads',
    goalLeadsMoreAria: 'Más opciones de la meta de nuevos leads',
    goalLeadsProgressAria: 'Progreso de nuevos leads',
    goalLeadsTarget: 'Meta: 18.000',
    kpiInvestmentsTitle: 'Inversiones',
    kpiInvestmentsContext: 'de inversiones',
    kpiLeadsTitle: 'Leads comprometidos (ROI)',
    kpiLeadsContext: 'leads alcanzados',
    kpiRoasTitle: 'ROAS',
    kpiRoasContext: 'ROAS de anuncios',
    kpiCacTitle: 'CAC',
    kpiCacContext: 'en el CAC',
    moreOptionsOfPrefix: 'Más opciones de',
    sparkRevenueHeading: 'Ingresos estimados',
    sparkRevenueMoreAria: 'Opciones de Ingresos estimados',
    sparkRevenueLabel: 'Tendencia positiva de ingresos estimados',
    sparkRevenueContext: 'de ingresos estimados',
    sparkEntryHeading: 'Tasa de entradas',
    sparkEntryMoreAria: 'Opciones de Tasa de entradas',
    sparkEntryLabel: 'Tendencia estable de tasa de entradas',
    sparkEntryFooter: '0% de crecimiento',
    sparkUsageHeading: 'Tiempo de uso del sistema',
    sparkUsageMoreAria: 'Opciones de Tiempo de uso',
    sparkUsageLabel: 'Oscilación en el tiempo de uso del sistema',
    sparkUsageContext: 'de tasa de uso del sistema',
    lineChartHeading: 'Evolución temporal',
    lineChartDescription: 'Volumen semanal de mensajes',
    lineChartTooltip: 'Evolución',
    chartMoreAria: 'Más opciones del gráfico',
    barChartHeading: 'Principales campañas por ROI',
    barChartDescription: 'Campañas con mejor retorno sobre la inversión en el período',
    helpDesc: 'Obtén respuestas sobre configuraciones de agentes, integraciones y comportamientos.',
    academyDesc: 'Aprende a crear recorridos de alto rendimiento con cursos prácticos y guiados.',
    communityDesc: 'Intercambia experiencias con otros Blippers y descubre cómo mejorar tus resultados.',
    dragLeadsTitle: 'Leads comprometidos',
    dragAdsTitle: 'Anuncios',
    dragConversationsTitle: 'Conversaciones iniciadas',
    dragNotePeriod: '+13% en el período',
    dragNoteGoalProgress: 'Meta en curso',
    dragNoteAds: '+13% en anuncios',
    dragNoteWhatsapp: 'WhatsApp oficial',
    dragIndicatorPrefix: 'Indicador',
    dragAddedByPlus: 'Agregado con +',
    demandGenHeading: 'Generación de demanda',
    demandGenDescription: 'Comprende cómo interactúan los usuarios e identifica oportunidades para generar demanda.',
    lineChartMoreAria: 'Más opciones de Evolución temporal',
  },
};

const getLineSeries = (t) => [
  { key: 'investido', label: t('seriesInvested'), color: 'ai-start' },
  { key: 'conversas', label: t('seriesConversations'), color: 'ai-middle' },
  { key: 'receita', label: t('seriesRevenue'), color: 'ai-end' },
];

const getLineData = (t) => [
  { key: '20/07', investido: 275000, conversas: 285000, receita: 120000 },
  { key: '27/07', investido: 282000, conversas: 294000, receita: 138000 },
  { key: '01/08', investido: 280000, conversas: 292000, receita: 140000 },
  { key: '05/08', investido: 256000, conversas: 305000, receita: 182000 },
  { key: '10/08', investido: 270000, conversas: 318000, receita: 96000 },
  { key: '15/08', investido: 185000, conversas: 350000, receita: 52000 },
  { key: t('today'), investido: 192000, conversas: 350000, receita: 68000 },
];

const getBarData = (t) => [
  { label: 'Black Friday Wpp', value: 100000 },
  { label: t('barCartReactivation'), value: 75000 },
  { label: t('barLaunch2026'), value: 59000 },
  { label: t('barPostSaleRepurchase'), value: 50000 },
  { label: t('barLoyaltyCoupon'), value: 44000 },
];

const getFilterCategories = (t) => [
  {
    id: 'campanha',
    label: t('filterCampaign'),
    search: true,
    options: ['Black Friday Wpp', t('barCartReactivation'), t('barLaunch2026')],
  },
  {
    id: 'canal',
    label: t('filterChannel'),
    options: ['WhatsApp', 'Instagram', 'Webchat'],
  },
];

const metricRowStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',
};

const footerMetaStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',
  gap: 'var(--uai-spacing-xs)',
};

const trendFooterStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--uai-spacing-2xs)',
};

export const GoalProgressCards = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  return (
    <UaiThemeProvider theme="light">
      <UaiGrid type="default" gap="2">
        <UaiCard size="sm" heading={t('goalCartsHeading')}>
          <UaiIconButton slot="actions" icon="more-options-vertical" variant="ghost" size="medium" aria-label={t('goalCartsMoreAria')} />
          <div style={metricRowStyle}>
            <UaiTypo variant="heading-xl" bold="semibold" margin={false}>
              680
            </UaiTypo>
            <UaiTypo variant="heading-xl" bold="semibold" margin={false}>
              68%
            </UaiTypo>
          </div>
          <UaiProgressBar percent={68} aria-label={t('goalCartsProgressAria')} />
          <div slot="footer" style={footerMetaStyle}>
            <span>{t('goalCartsTarget')}</span>
            <span>{t('goalPeriod')}</span>
          </div>
        </UaiCard>

        <UaiCard size="sm" heading={t('goalLeadsHeading')}>
          <UaiIconButton slot="actions" icon="more-options-vertical" variant="ghost" size="medium" aria-label={t('goalLeadsMoreAria')} />
          <div style={metricRowStyle}>
            <UaiTypo variant="heading-xl" bold="semibold" margin={false}>
              13.578
            </UaiTypo>
            <UaiTypo variant="heading-xl" bold="semibold" margin={false}>
              61%
            </UaiTypo>
          </div>
          <UaiProgressBar percent={61} aria-label={t('goalLeadsProgressAria')} />
          <div slot="footer" style={footerMetaStyle}>
            <span>{t('goalLeadsTarget')}</span>
            <span>{t('goalPeriod')}</span>
          </div>
        </UaiCard>
      </UaiGrid>
    </UaiThemeProvider>
  );
};

export const KpiIndicatorRow = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  const kpis = [
    { title: t('kpiInvestmentsTitle'), value: 'R$ 184.420', delta: '+13%', context: t('kpiInvestmentsContext'), positive: true },
    { title: t('kpiLeadsTitle'), value: '1.240', delta: '-13%', context: t('kpiLeadsContext'), positive: false },
    { title: t('kpiRoasTitle'), value: '87,4%', delta: '+13%', context: t('kpiRoasContext'), positive: true },
    { title: t('kpiCacTitle'), value: '12,41', delta: '-17,7s', context: t('kpiCacContext'), positive: false },
  ];

  return (
    <UaiThemeProvider theme="light">
      <UaiGrid type="default" gap="2">
        {kpis.map((item) => (
          <UaiCard key={item.title} size="sm" heading={item.title}>
            <UaiIconButton
              slot="actions"
              icon="more-options-vertical"
              variant="ghost"
              size="short"
              aria-label={`${t('moreOptionsOfPrefix')} ${item.title}`}
            />
            <UaiTypo variant="heading-xl" bold="semibold" margin={false}>
              {item.value}
            </UaiTypo>
            <div slot="footer" style={trendFooterStyle}>
              <span
                style={{
                  color: item.positive ? 'var(--uai-feedback-success)' : 'var(--uai-feedback-error)',
                  fontWeight: 'var(--uai-font-weight-medium)',
                }}
              >
                {item.delta}
              </span>
              <span>{item.context}</span>
            </div>
          </UaiCard>
        ))}
      </UaiGrid>
    </UaiThemeProvider>
  );
};

export const SparklineTrendRow = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  return (
    <UaiThemeProvider theme="light">
      <UaiGrid type="default" gap="2">
        <UaiCard size="sm" heading={t('sparkRevenueHeading')}>
          <UaiIconButton slot="actions" icon="more-options-vertical" variant="ghost" size="short" aria-label={t('sparkRevenueMoreAria')} />
          <UaiSparkline variant="positive" data={[32, 38, 28, 56, 48, 54]} label={t('sparkRevenueLabel')} />
          <div slot="footer" style={trendFooterStyle}>
            <span style={{ color: 'var(--uai-feedback-success)', fontWeight: 'var(--uai-font-weight-medium)' }}>+13%</span>
            <span>{t('sparkRevenueContext')}</span>
          </div>
        </UaiCard>

        <UaiCard size="sm" heading={t('sparkEntryHeading')}>
          <UaiIconButton slot="actions" icon="more-options-vertical" variant="ghost" size="short" aria-label={t('sparkEntryMoreAria')} />
          <UaiSparkline variant="neutral" data={[50, 50, 50, 50, 50]} label={t('sparkEntryLabel')} />
          <div slot="footer" style={trendFooterStyle}>
            <span>{t('sparkEntryFooter')}</span>
          </div>
        </UaiCard>

        <UaiCard size="sm" heading={t('sparkUsageHeading')}>
          <UaiIconButton slot="actions" icon="more-options-vertical" variant="ghost" size="short" aria-label={t('sparkUsageMoreAria')} />
          <UaiSparkline variant="negative" data={[54, 46, 58, 30, 42, 34]} label={t('sparkUsageLabel')} />
          <div slot="footer" style={trendFooterStyle}>
            <span style={{ color: 'var(--uai-feedback-error)', fontWeight: 'var(--uai-font-weight-medium)' }}>+13%</span>
            <span>{t('sparkUsageContext')}</span>
          </div>
        </UaiCard>
      </UaiGrid>
    </UaiThemeProvider>
  );
};

export const LineChartEvolutionCard = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  return (
    <UaiThemeProvider theme="light">
      <UaiGrid type="default" gap="2">
        <UaiCard size="md" heading={t('lineChartHeading')} description={t('lineChartDescription')}>
          <UaiIconButton slot="actions" icon="more-options-vertical" variant="ghost" size="medium" aria-label={t('chartMoreAria')} />
          <UaiLineChart
            series={getLineSeries(t)}
            data={getLineData(t)}
            tooltipTitle={t('lineChartTooltip')}
          />
        </UaiCard>
      </UaiGrid>
    </UaiThemeProvider>
  );
};

export const BarChartRankingCard = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  return (
    <UaiThemeProvider theme="light">
      <UaiGrid type="default" gap="2">
        <UaiCard
          size="md"
          heading={t('barChartHeading')}
          description={t('barChartDescription')}
        >
          <UaiIconButton slot="actions" icon="more-options-vertical" variant="ghost" size="medium" aria-label={t('chartMoreAria')} />
          <UaiBarChart
            data={getBarData(t)}
            seriesLabel="ROI"
            format="currency"
          />
        </UaiCard>
      </UaiGrid>
    </UaiThemeProvider>
  );
};

export const ResourceActionRow = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  const resources = [
    {
      icon: 'question',
      title: 'Blip Help',
      description: t('helpDesc'),
    },
    {
      icon: 'book',
      title: 'Blip Academy',
      description: t('academyDesc'),
    },
    {
      icon: 'team',
      title: 'Blip Community',
      description: t('communityDesc'),
    },
  ];

  return (
    <UaiThemeProvider theme="light">
      <UaiGrid type="default" gap="2">
        {resources.map((res) => (
          <UaiCard key={res.title} size="sm">
            <UaiIconBox slot="icon" size="lg" icon={res.icon} />
            <UaiIconButton
              slot="actions"
              icon="more-options-vertical"
              variant="ghost"
              size="short"
              aria-label={`${t('moreOptionsOfPrefix')} ${res.title}`}
            />
            <UaiTypo variant="title" bold="medium" margin={false}>
              {res.title}
            </UaiTypo>
            <UaiTypo variant="body-base" margin={false}>
              <span style={{ color: 'var(--uai-content-secondary)' }}>{res.description}</span>
            </UaiTypo>
          </UaiCard>
        ))}
      </UaiGrid>
    </UaiThemeProvider>
  );
};

export const DraggableDashboardBuilder = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  const [sections, setSections] = useState([
    {
      id: 'sec-demand',
      cards: [
        { id: 'c1', titleKey: 'kpiInvestmentsTitle', value: 'R$ 184.420', noteKey: 'dragNotePeriod' },
        { id: 'c2', titleKey: 'dragLeadsTitle', value: '1.240', noteKey: 'dragNoteGoalProgress' },
        { id: 'c3', titleKey: 'kpiRoasTitle', value: '87,4%', noteKey: 'dragNoteAds' },
      ],
    },
    {
      id: 'sec-channels',
      cards: [
        { id: 'c4', titleKey: 'dragAdsTitle', value: '13.290', noteKey: 'dragNoteAds' },
        { id: 'c5', titleKey: 'dragConversationsTitle', value: '8.412', noteKey: 'dragNoteWhatsapp' },
      ],
    },
  ]);

  const handleReorder = (ev) => {
    const { fromIndex, toIndex } = ev.detail;
    setSections((prev) => {
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  };

  const handleAddCard = (sectionId) => {
    setSections((prev) =>
      prev.map((sec) => {
        if (sec.id !== sectionId || sec.cards.length >= 4) return sec;
        const nextNum = sec.cards.length + 1;
        return {
          ...sec,
          cards: [
            ...sec.cards,
            { id: `${sectionId}-${nextNum}`, addedNum: nextNum, value: '1.000', noteKey: 'dragAddedByPlus' },
          ],
        };
      }),
    );
  };

  return (
    <UaiThemeProvider theme="light">
      <div
        style={{
          padding: 'var(--uai-spacing-xl) var(--uai-spacing-6xl)',
          backgroundColor: 'var(--uai-surface-background)',
        }}
      >
        <UaiGrid direction="column" gap="2" sortable controlledReorder onUaiReorder={handleReorder}>
          {sections.map((section) => (
            <UaiGrid
              key={section.id}
              type="draggable"
              gap="2"
              maxItems={4}
              onUaiAddClick={() => handleAddCard(section.id)}
            >
              {section.cards.map((card) => {
                const cardTitle = card.addedNum
                  ? `${t('dragIndicatorPrefix')} ${card.addedNum}`
                  : t(card.titleKey);
                return (
                  <UaiCard key={card.id} size="sm" heading={cardTitle}>
                    <UaiIconButton
                      slot="actions"
                      icon="more-options-vertical"
                      variant="ghost"
                      size="short"
                      aria-label={`${t('moreOptionsOfPrefix')} ${cardTitle}`}
                    />
                    <UaiTypo variant="heading-xl" bold="semibold" margin={false}>
                      {card.value}
                    </UaiTypo>
                    <div slot="footer">{t(card.noteKey)}</div>
                  </UaiCard>
                );
              })}
            </UaiGrid>
          ))}
        </UaiGrid>
      </div>
    </UaiThemeProvider>
  );
};

export const FullAnalyticsSection = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [period, setPeriod] = useState('7d');
  const [filters, setFilters] = useState({});

  return (
    <UaiThemeProvider theme="light">
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--uai-spacing-xl)',
          padding: 'var(--uai-spacing-xl) var(--uai-spacing-6xl)',
          backgroundColor: 'var(--uai-surface-background)',
        }}
      >
        <UaiFilterBar
          selectedPeriod={period}
          categories={getFilterCategories(t)}
          appliedFilters={filters}
          onUaiPeriodChange={(ev) => setPeriod(ev.detail.id)}
          onUaiFilterChange={(ev) => setFilters(ev.detail.filters)}
        />
        <UaiGrid direction="column" gap="2" alignItems="center">
          <UaiGrid type="default" gap="2">
            <UaiSectionTitle
              heading={t('demandGenHeading')}
              description={t('demandGenDescription')}
            />
          </UaiGrid>
          <UaiGrid type="default" gap="2">
            <UaiCard size="md" heading={t('lineChartHeading')} description={t('lineChartDescription')}>
              <UaiIconButton slot="actions" icon="more-options-vertical" variant="ghost" size="medium" aria-label={t('lineChartMoreAria')} />
              <UaiLineChart series={getLineSeries(t)} data={getLineData(t)} tooltipTitle={t('lineChartTooltip')} />
            </UaiCard>
          </UaiGrid>
        </UaiGrid>
      </div>
    </UaiThemeProvider>
  );
};
