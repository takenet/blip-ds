import React, { useState } from 'react';
import {
  UaiThemeProvider,
  UaiPageHeader,
  UaiButton,
  UaiFilterBar,
  UaiGrid,
  UaiCard,
  UaiIconBox,
  UaiIconButton,
  UaiSectionTitle,
  UaiProgressBar,
  UaiSparkline,
  UaiBarChart,
  UaiLineChart,
  UaiTypo,
  UaiAvatar,
  UaiIcon,
} from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';

export default {
  title: 'Templates/(MFE) Dashboard Analytics',
  id: 'templates-mfe-página-analítica-uai',
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    theme: {
      options: ['light', 'dark'],
      control: 'inline-radio',
      description: 'Switches between UAI Light (4649:22352) and Dark (4649:21730) themes.',
    },
    viewportMode: {
      options: ['mfe-isolated', 'inside-portal-shell'],
      control: 'inline-radio',
      description: 'Compares the isolated MFE view with the MFE embedded inside the Portal Shell.',
    },
    showLayoutGuides: {
      control: 'boolean',
      description: 'Displays layout guides for gutters (--uai-spacing-6xl), content width (--uai-width-content), and rhythm (--uai-spacing-md).',
    },
  },
  args: {
    theme: 'light',
    viewportMode: 'inside-portal-shell',
    showLayoutGuides: false,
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
    pageHeading: 'Marketing Overview',
    heroAria: 'Intelligence highlight',
    heroOverline: 'OVERLINE LABEL',
    heroHeading: 'Smarter support, more human conversations',
    heroDescription:
      'Every interaction becomes a memorable experience. With the help of AI assistants, your customers enjoy authentic, personalized conversations that build deeper connections.',
    exploreInsights: 'Explore insights',
    configureGoals: 'Configure goals',
    searchPlaceholder: 'Search campaigns or flows',
    goalCartsHeading: 'Recover abandoned carts',
    goalMoreAria: 'More goal options',
    goalCartsProgressAria: 'Carts progress',
    goalCartsTarget: 'Goal: 1,000',
    goalPeriod: 'Period: 07/01/2026 to 07/31/2026',
    goalLeadsHeading: 'New leads',
    goalLeadsMoreAria: 'More options for new leads',
    goalLeadsProgressAria: 'New leads progress',
    goalLeadsTarget: 'Goal: 18,000',
    demandGenHeading: 'Demand generation',
    demandGenDescription: 'Understand how users interact and identify opportunities for demand generation.',
    kpiInvestmentsTitle: 'Investments',
    kpiInvestmentsContext: 'in investments',
    kpiLeadsTitle: 'Engaged Leads (ROI)',
    kpiLeadsContext: 'leads reached',
    kpiRoasTitle: 'ROAS',
    kpiRoasContext: 'ad ROAS',
    kpiCacTitle: 'CAC',
    kpiCacContext: 'in CAC',
    kpiNewTitle: 'New KPI',
    kpiNewContext: 'in period',
    optionsOfPrefix: 'Options for',
    lineChartHeading: 'Time evolution',
    lineChartDescription: 'Weekly message volume',
    lineChartMoreAria: 'More options for Time evolution',
    lineChartTooltip: 'Evolution',
    sparkRevenueHeading: 'Estimated revenue',
    sparkRevenueMoreAria: 'Revenue options',
    sparkPositiveLabel: 'Positive trend',
    sparkRevenueContext: 'in estimated revenue',
    sparkEntryHeading: 'Entry rate',
    sparkEntryMoreAria: 'Rate options',
    sparkNeutralLabel: 'Neutral trend',
    sparkEntryFooter: '0% growth',
    sparkUsageHeading: 'System usage time',
    sparkUsageMoreAria: 'Time options',
    sparkNegativeLabel: 'Downward trend',
    sparkUsageContext: 'in system usage rate',
    barChartHeading: 'Top campaigns by ROI',
    barChartDescription: 'Campaigns with the highest return on investment in the period',
    barChartMoreAria: 'More options for Top campaigns',
    footerHeading: 'Learn everything about Smart Contact',
    footerDescription: 'Learn from specialists how to get the best results',
    helpDesc: 'Get answers about agent settings, integrations, and behaviors.',
    academyDesc: 'Learn to build high-performing journeys with practical, guided courses.',
    communityDesc: 'Exchange experiences with other Blippers and discover how to improve your results.',
    shellOrgContext: 'Organization · General Support',
    shellHelpAria: 'Help',
    shellNotificationsAria: 'Notifications',
    shellSidebarAria: 'Portal side menu',
    shellHomeAria: 'Home',
    shellFlowsAria: 'Flows',
    shellAudienceAria: 'Audience',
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
    pageHeading: 'Visão geral de Marketing',
    heroAria: 'Destaque de inteligência',
    heroOverline: 'OVERLINE LABEL',
    heroHeading: 'Atendimentos mais inteligentes, conversas mais humanas',
    heroDescription:
      'Cada interação se transforma em uma experiência memorável. Com a ajuda de assistentes de IA, seus clientes vivenciam conversas autênticas e personalizadas, criando conexões mais profundas.',
    exploreInsights: 'Explorar insights',
    configureGoals: 'Configurar metas',
    searchPlaceholder: 'Buscar campanhas ou fluxos',
    goalCartsHeading: 'Recuperar carrinhos abandonados',
    goalMoreAria: 'Mais opções da meta',
    goalCartsProgressAria: 'Progresso de carrinhos',
    goalCartsTarget: 'Meta: 1.000',
    goalPeriod: 'Período: 01/07/2026 a 31/07/2026',
    goalLeadsHeading: 'Novos leads',
    goalLeadsMoreAria: 'Mais opções de novos leads',
    goalLeadsProgressAria: 'Progresso de novos leads',
    goalLeadsTarget: 'Meta: 18.000',
    demandGenHeading: 'Geração de demanda',
    demandGenDescription: 'Entenda como os usuários interagem e identifique oportunidades para geração de demanda.',
    kpiInvestmentsTitle: 'Investimentos',
    kpiInvestmentsContext: 'de investimentos',
    kpiLeadsTitle: 'Leads Engajados (ROI)',
    kpiLeadsContext: 'leads atingidos',
    kpiRoasTitle: 'ROAS',
    kpiRoasContext: 'ROAS de anúncios',
    kpiCacTitle: 'CAC',
    kpiCacContext: 'no CAC',
    kpiNewTitle: 'Novo KPI',
    kpiNewContext: 'no período',
    optionsOfPrefix: 'Opções de',
    lineChartHeading: 'Evolução temporal',
    lineChartDescription: 'Volume semanal de mensagens',
    lineChartMoreAria: 'Mais opções de Evolução temporal',
    lineChartTooltip: 'Evolução',
    sparkRevenueHeading: 'Receita estimada',
    sparkRevenueMoreAria: 'Opções de Receita',
    sparkPositiveLabel: 'Tendência positiva',
    sparkRevenueContext: 'de receita estimada',
    sparkEntryHeading: 'Taxa de entradas',
    sparkEntryMoreAria: 'Opções de Taxa',
    sparkNeutralLabel: 'Tendência neutra',
    sparkEntryFooter: '0% de crescimento',
    sparkUsageHeading: 'Tempo de uso do sistema',
    sparkUsageMoreAria: 'Opções de Tempo',
    sparkNegativeLabel: 'Tendência de queda',
    sparkUsageContext: 'de taxa de uso do sistema',
    barChartHeading: 'Top campanhas por ROI',
    barChartDescription: 'Campanhas com melhor retorno sobre investimento no período',
    barChartMoreAria: 'Mais opções de Top campanhas',
    footerHeading: 'Saiba tudo sobre o Contato Inteligente',
    footerDescription: 'Aprenda com especialistas a extrair o máximo de resultados',
    helpDesc: 'Obtenha respostas sobre configurações de agentes, integrações e comportamentos.',
    academyDesc: 'Aprenda a criar jornadas de alto desempenho com cursos práticos e guiados.',
    communityDesc: 'Troque experiência com outros Blippers e descubra como melhorar seus resultados.',
    shellOrgContext: 'Organização · Atendimento Geral',
    shellHelpAria: 'Ajuda',
    shellNotificationsAria: 'Notificações',
    shellSidebarAria: 'Menu lateral do Portal',
    shellHomeAria: 'Início',
    shellFlowsAria: 'Fluxos',
    shellAudienceAria: 'Público',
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
    pageHeading: 'Resumen de Marketing',
    heroAria: 'Destacado de inteligencia',
    heroOverline: 'ETIQUETA SUPERIOR',
    heroHeading: 'Atenciones más inteligentes, conversaciones más humanas',
    heroDescription:
      'Cada interacción se transforma en una experiencia memorable. Con la ayuda de asistentes de IA, tus clientes viven conversaciones auténticas y personalizadas, creando conexiones más profundas.',
    exploreInsights: 'Explorar insights',
    configureGoals: 'Configurar metas',
    searchPlaceholder: 'Buscar campañas o flujos',
    goalCartsHeading: 'Recuperar carritos abandonados',
    goalMoreAria: 'Más opciones de la meta',
    goalCartsProgressAria: 'Progreso de carritos',
    goalCartsTarget: 'Meta: 1.000',
    goalPeriod: 'Período: 01/07/2026 a 31/07/2026',
    goalLeadsHeading: 'Nuevos leads',
    goalLeadsMoreAria: 'Más opciones de nuevos leads',
    goalLeadsProgressAria: 'Progreso de nuevos leads',
    goalLeadsTarget: 'Meta: 18.000',
    demandGenHeading: 'Generación de demanda',
    demandGenDescription: 'Comprende cómo interactúan los usuarios e identifica oportunidades para generar demanda.',
    kpiInvestmentsTitle: 'Inversiones',
    kpiInvestmentsContext: 'de inversiones',
    kpiLeadsTitle: 'Leads comprometidos (ROI)',
    kpiLeadsContext: 'leads alcanzados',
    kpiRoasTitle: 'ROAS',
    kpiRoasContext: 'ROAS de anuncios',
    kpiCacTitle: 'CAC',
    kpiCacContext: 'en el CAC',
    kpiNewTitle: 'Nuevo KPI',
    kpiNewContext: 'en el período',
    optionsOfPrefix: 'Opciones de',
    lineChartHeading: 'Evolución temporal',
    lineChartDescription: 'Volumen semanal de mensajes',
    lineChartMoreAria: 'Más opciones de Evolución temporal',
    lineChartTooltip: 'Evolución',
    sparkRevenueHeading: 'Ingresos estimados',
    sparkRevenueMoreAria: 'Opciones de Ingresos',
    sparkPositiveLabel: 'Tendencia positiva',
    sparkRevenueContext: 'de ingresos estimados',
    sparkEntryHeading: 'Tasa de entradas',
    sparkEntryMoreAria: 'Opciones de Tasa',
    sparkNeutralLabel: 'Tendencia neutral',
    sparkEntryFooter: '0% de crecimiento',
    sparkUsageHeading: 'Tiempo de uso del sistema',
    sparkUsageMoreAria: 'Opciones de Tiempo',
    sparkNegativeLabel: 'Tendencia a la baja',
    sparkUsageContext: 'de tasa de uso del sistema',
    barChartHeading: 'Principales campañas por ROI',
    barChartDescription: 'Campañas con mejor retorno sobre la inversión en el período',
    barChartMoreAria: 'Más opciones de Principales campañas',
    footerHeading: 'Conoce todo sobre el Contacto Inteligente',
    footerDescription: 'Aprende con especialistas a obtener los mejores resultados',
    helpDesc: 'Obtén respuestas sobre configuraciones de agentes, integraciones y comportamientos.',
    academyDesc: 'Aprende a crear recorridos de alto rendimiento con cursos prácticos y guiados.',
    communityDesc: 'Intercambia experiencias con otros Blippers y descubre cómo mejorar tus resultados.',
    shellOrgContext: 'Organización · Atención General',
    shellHelpAria: 'Ayuda',
    shellNotificationsAria: 'Notificaciones',
    shellSidebarAria: 'Menú lateral del Portal',
    shellHomeAria: 'Inicio',
    shellFlowsAria: 'Flujos',
    shellAudienceAria: 'Público',
  },
};

export const AnalyticsPageMFE = ({ theme, viewportMode, showLayoutGuides }) => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  const lineSeries = [
    { key: 'investido', label: t('seriesInvested'), color: 'ai-start' },
    { key: 'conversas', label: t('seriesConversations'), color: 'ai-middle' },
    { key: 'receita', label: t('seriesRevenue'), color: 'ai-end' },
  ];

  const lineData = [
    { key: '20/07', investido: 275000, conversas: 285000, receita: 120000 },
    { key: '27/07', investido: 282000, conversas: 294000, receita: 138000 },
    { key: '01/08', investido: 280000, conversas: 292000, receita: 140000 },
    { key: '05/08', investido: 256000, conversas: 305000, receita: 182000 },
    { key: '10/08', investido: 270000, conversas: 318000, receita: 96000 },
    { key: '15/08', investido: 185000, conversas: 350000, receita: 52000 },
    { key: t('today'), investido: 192000, conversas: 350000, receita: 68000 },
  ];

  const barData = [
    { label: 'Black Friday Wpp', value: 100000 },
    { label: t('barCartReactivation'), value: 75000 },
    { label: t('barLaunch2026'), value: 59000 },
    { label: t('barPostSaleRepurchase'), value: 50000 },
    { label: t('barLoyaltyCoupon'), value: 44000 },
  ];

  const filterCategories = [
    {
      id: 'campanha',
      label: t('filterCampaign'),
      search: true,
      options: ['Black Friday Wpp', t('barCartReactivation'), t('barLaunch2026'), t('barLoyaltyCoupon')],
    },
    {
      id: 'canal',
      label: t('filterChannel'),
      options: ['WhatsApp', 'Instagram', 'Webchat'],
    },
  ];

  const [period, setPeriod] = useState('7d');
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({});
  const [kpiCards, setKpiCards] = useState([
    { id: 'investments', titleKey: 'kpiInvestmentsTitle', value: 'R$ 184.420', delta: '+13%', contextKey: 'kpiInvestmentsContext', positive: true },
    { id: 'leads', titleKey: 'kpiLeadsTitle', value: '1.240', delta: '-13%', contextKey: 'kpiLeadsContext', positive: false },
    { id: 'roas', titleKey: 'kpiRoasTitle', value: '87,4%', delta: '+13%', contextKey: 'kpiRoasContext', positive: true },
    { id: 'cac', titleKey: 'kpiCacTitle', value: '12,41', delta: '-17,7s', contextKey: 'kpiCacContext', positive: false },
  ]);

  const guideZoneStyle = showLayoutGuides
    ? {
        outline: 'var(--uai-border-width-default) dashed var(--uai-accent-ai-start)',
        backgroundImage:
          'linear-gradient(to right, var(--uai-feedback-info-subtle) var(--uai-spacing-6xl), transparent var(--uai-spacing-6xl), transparent calc(100% - var(--uai-spacing-6xl)), var(--uai-feedback-info-subtle) calc(100% - var(--uai-spacing-6xl)))',
      }
    : {};

  const mfeContent = (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        flex: '1 1 auto',
        minWidth: 0,
        width: '100%',
        backgroundColor: 'var(--uai-surface-background)',
        color: 'var(--uai-content-primary)',
        borderTopLeftRadius: viewportMode === 'inside-portal-shell' ? 'var(--uai-radius-2xl)' : 'var(--uai-radius-none)',
        borderLeft:
          viewportMode === 'inside-portal-shell'
            ? 'var(--uai-border-width-default) solid var(--uai-border-default)'
            : 'none',
        borderTop:
          viewportMode === 'inside-portal-shell'
            ? 'var(--uai-border-width-default) solid var(--uai-border-default)'
            : 'none',
        overflow: 'hidden',
      }}
    >
      {/* Zona 1: UaiPageHeader */}
      <div style={{ width: '100%', ...guideZoneStyle }}>
        <UaiPageHeader level="primary" heading={t('pageHeading')} />
      </div>

      {/* Zona 2: Hero de Página */}
      <section
        aria-label={t('heroAria')}
        style={{
          boxSizing: 'border-box',
          width: '100%',
          paddingInline: 'var(--uai-spacing-6xl)',
          display: 'flex',
          justifyContent: 'center',
          ...guideZoneStyle,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--uai-spacing-md)',
            width: '100%',
            maxWidth: 'var(--uai-width-content)',
            paddingBlock: 'var(--uai-spacing-3xl)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--uai-spacing-xs)' }}>
            <UaiIcon name="sparkle-ai" size="medium" />
            <UaiTypo variant="overline" bold="medium" letterSpacing="expanded" margin={false}>
              {t('heroOverline')}
            </UaiTypo>
          </div>
          <UaiTypo tag="h2" variant="heading-xl" bold="semibold" margin={false}>
            {t('heroHeading')}
          </UaiTypo>
          <div style={{ maxWidth: 'calc(var(--uai-width-content) * 0.6)' }}>
            <UaiTypo variant="body-base" margin={false}>
              <span style={{ color: 'var(--uai-content-secondary)' }}>
                {t('heroDescription')}
              </span>
            </UaiTypo>
          </div>
          <div style={{ display: 'flex', gap: 'var(--uai-spacing-xs)' }}>
            <UaiButton variant="solid" color="primary" size="medium">
              {t('exploreInsights')}
            </UaiButton>
            <UaiButton variant="outline" color="content" size="medium">
              {t('configureGoals')}
            </UaiButton>
          </div>
        </div>
      </section>

      {/* Zona 3: UaiFilterBar */}
      <div
        style={{
          boxSizing: 'border-box',
          width: '100%',
          paddingInline: 'var(--uai-spacing-6xl)',
          display: 'flex',
          justifyContent: 'center',
          ...guideZoneStyle,
        }}
      >
        <UaiFilterBar
          selectedPeriod={period}
          searchValue={search}
          searchPlaceholder={t('searchPlaceholder')}
          categories={filterCategories}
          appliedFilters={filters}
          onUaiPeriodChange={(ev) => setPeriod(ev.detail.id)}
          onUaiSearchChange={(ev) => setSearch(ev.detail.value)}
          onUaiFilterChange={(ev) => setFilters(ev.detail.filters)}
        />
      </div>

      {/* Zona 4: Corpo Content (pilha de UaiGrid com gap="2" -> --uai-spacing-md) */}
      <main
        style={{
          boxSizing: 'border-box',
          width: '100%',
          padding: 'var(--uai-spacing-xl) var(--uai-spacing-6xl)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          ...guideZoneStyle,
        }}
      >
        <UaiGrid direction="column" gap="2" sortable>
          {/* Fileira de Metas */}
          <UaiGrid type="default" gap="2">
            <UaiCard size="sm" heading={t('goalCartsHeading')}>
              <UaiIconButton slot="actions" icon="more-options-vertical" variant="ghost" size="medium" aria-label={t('goalMoreAria')} />
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                <UaiTypo variant="heading-xl" bold="semibold" margin={false}>680</UaiTypo>
                <UaiTypo variant="heading-xl" bold="semibold" margin={false}>68%</UaiTypo>
              </div>
              <UaiProgressBar percent={68} aria-label={t('goalCartsProgressAria')} />
              <div slot="footer" style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                <span>{t('goalCartsTarget')}</span>
                <span>{t('goalPeriod')}</span>
              </div>
            </UaiCard>

            <UaiCard size="sm" heading={t('goalLeadsHeading')}>
              <UaiIconButton slot="actions" icon="more-options-vertical" variant="ghost" size="medium" aria-label={t('goalLeadsMoreAria')} />
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                <UaiTypo variant="heading-xl" bold="semibold" margin={false}>13.578</UaiTypo>
                <UaiTypo variant="heading-xl" bold="semibold" margin={false}>61%</UaiTypo>
              </div>
              <UaiProgressBar percent={61} aria-label={t('goalLeadsProgressAria')} />
              <div slot="footer" style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                <span>{t('goalLeadsTarget')}</span>
                <span>{t('goalPeriod')}</span>
              </div>
            </UaiCard>
          </UaiGrid>

          {/* Título de Seção */}
          <UaiGrid type="default" gap="2">
            <UaiSectionTitle
              heading={t('demandGenHeading')}
              description={t('demandGenDescription')}
            />
          </UaiGrid>

          {/* Fileira Draggable de KPIs (com orelhas laterais dentro da calha de 72px) */}
          <UaiGrid
            type="draggable"
            gap="2"
            maxItems={4}
            onUaiAddClick={() =>
              setKpiCards((prev) =>
                prev.length < 4
                  ? [...prev, { id: `kpi-${prev.length + 1}`, titleKey: 'kpiNewTitle', value: '1.000', delta: '+5%', contextKey: 'kpiNewContext', positive: true }]
                  : prev,
              )
            }
          >
            {kpiCards.map((item) => {
              const title = t(item.titleKey);
              return (
                <UaiCard key={item.id} size="sm" heading={title}>
                  <UaiIconButton
                    slot="actions"
                    icon="more-options-vertical"
                    variant="ghost"
                    size="short"
                    aria-label={`${t('optionsOfPrefix')} ${title}`}
                  />
                  <UaiTypo variant="heading-xl" bold="semibold" margin={false}>
                    {item.value}
                  </UaiTypo>
                  <div slot="footer" style={{ display: 'flex', gap: 'var(--uai-spacing-2xs)' }}>
                    <span
                      style={{
                        color: item.positive ? 'var(--uai-feedback-success)' : 'var(--uai-feedback-error)',
                        fontWeight: 'var(--uai-font-weight-medium)',
                      }}
                    >
                      {item.delta}
                    </span>
                    <span>{t(item.contextKey)}</span>
                  </div>
                </UaiCard>
              );
            })}
          </UaiGrid>

          {/* Fileira Gráfico de Linhas */}
          <UaiGrid type="draggable" gap="2" maxItems={2} addDisabled>
            <UaiCard size="md" heading={t('lineChartHeading')} description={t('lineChartDescription')}>
              <UaiIconButton slot="actions" icon="more-options-vertical" variant="ghost" size="medium" aria-label={t('lineChartMoreAria')} />
              <UaiLineChart series={lineSeries} data={lineData} tooltipTitle={t('lineChartTooltip')} />
            </UaiCard>
          </UaiGrid>

          {/* Fileira Sparklines */}
          <UaiGrid type="draggable" gap="2" maxItems={4}>
            <UaiCard size="sm" heading={t('sparkRevenueHeading')}>
              <UaiIconButton slot="actions" icon="more-options-vertical" variant="ghost" size="short" aria-label={t('sparkRevenueMoreAria')} />
              <UaiSparkline variant="positive" data={[32, 38, 28, 56, 48, 54]} label={t('sparkPositiveLabel')} />
              <div slot="footer" style={{ display: 'flex', gap: 'var(--uai-spacing-2xs)' }}>
                <span style={{ color: 'var(--uai-feedback-success)', fontWeight: 'var(--uai-font-weight-medium)' }}>+13%</span>
                <span>{t('sparkRevenueContext')}</span>
              </div>
            </UaiCard>
            <UaiCard size="sm" heading={t('sparkEntryHeading')}>
              <UaiIconButton slot="actions" icon="more-options-vertical" variant="ghost" size="short" aria-label={t('sparkEntryMoreAria')} />
              <UaiSparkline variant="neutral" data={[50, 50, 50, 50, 50]} label={t('sparkNeutralLabel')} />
              <div slot="footer">{t('sparkEntryFooter')}</div>
            </UaiCard>
            <UaiCard size="sm" heading={t('sparkUsageHeading')}>
              <UaiIconButton slot="actions" icon="more-options-vertical" variant="ghost" size="short" aria-label={t('sparkUsageMoreAria')} />
              <UaiSparkline variant="negative" data={[54, 46, 58, 30, 42, 34]} label={t('sparkNegativeLabel')} />
              <div slot="footer" style={{ display: 'flex', gap: 'var(--uai-spacing-2xs)' }}>
                <span style={{ color: 'var(--uai-feedback-error)', fontWeight: 'var(--uai-font-weight-medium)' }}>+13%</span>
                <span>{t('sparkUsageContext')}</span>
              </div>
            </UaiCard>
          </UaiGrid>

          {/* Fileira Gráfico de Barras */}
          <UaiGrid type="draggable" gap="2" maxItems={2} addDisabled>
            <UaiCard
              size="md"
              heading={t('barChartHeading')}
              description={t('barChartDescription')}
            >
              <UaiIconButton slot="actions" icon="more-options-vertical" variant="ghost" size="medium" aria-label={t('barChartMoreAria')} />
              <UaiBarChart data={barData} seriesLabel="ROI" format="currency" />
            </UaiCard>
          </UaiGrid>
        </UaiGrid>
      </main>

      {/* Zona 5: Rodapé Institucional (_PageFooter) */}
      <footer
        style={{
          boxSizing: 'border-box',
          width: '100%',
          padding: 'var(--uai-spacing-xl) var(--uai-spacing-6xl)',
          backgroundColor: 'var(--uai-surface-contrast)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'var(--uai-spacing-lg)',
          ...guideZoneStyle,
        }}
      >
        <div style={{ width: '100%', maxWidth: 'var(--uai-width-content)' }}>
          <UaiSectionTitle
            padding={false}
            heading={t('footerHeading')}
            description={t('footerDescription')}
          />
        </div>
        <UaiGrid type="default" gap="2">
          {[
            {
              icon: 'question',
              title: 'Blip Help',
              desc: t('helpDesc'),
            },
            {
              icon: 'book',
              title: 'Blip Academy',
              desc: t('academyDesc'),
            },
            {
              icon: 'team',
              title: 'Blip Community',
              desc: t('communityDesc'),
            },
          ].map((res) => (
            <UaiCard key={res.title} size="sm">
              <UaiIconBox slot="icon" size="lg" icon={res.icon} />
              <UaiIconButton
                slot="actions"
                icon="more-options-vertical"
                variant="ghost"
                size="short"
                aria-label={`${t('optionsOfPrefix')} ${res.title}`}
              />
              <UaiTypo variant="title" bold="medium" margin={false}>
                {res.title}
              </UaiTypo>
              <UaiTypo variant="body-base" margin={false}>
                <span style={{ color: 'var(--uai-content-secondary)' }}>{res.desc}</span>
              </UaiTypo>
            </UaiCard>
          ))}
        </UaiGrid>
      </footer>
    </div>
  );

  return (
    <UaiThemeProvider theme={theme}>
      {viewportMode === 'mfe-isolated' ? (
        mfeContent
      ) : (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            backgroundColor: 'var(--uai-surface-paper)',
            color: 'var(--uai-content-primary)',
          }}
        >
          {/* Simulação da barra superior do Shell do Portal */}
          <header
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxSizing: 'border-box',
              padding: 'var(--uai-spacing-md) var(--uai-spacing-lg)',
              backgroundColor: 'var(--uai-surface-paper)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--uai-spacing-sm)' }}>
              <UaiTypo variant="title-md" bold="bold" margin={false}>
                blip
              </UaiTypo>
              <UaiTypo variant="body-sm" margin={false}>
                <span style={{ color: 'var(--uai-content-secondary)' }}>{t('shellOrgContext')}</span>
              </UaiTypo>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--uai-spacing-xs)' }}>
              <UaiIconButton icon="question" variant="ghost" size="medium" aria-label={t('shellHelpAria')} />
              <UaiIconButton icon="bell" variant="ghost" size="medium" aria-label={t('shellNotificationsAria')} />
              <UaiAvatar name="C J" size="standard" color="surface" />
            </div>
          </header>

          {/* Simulação de UaiSidemenu colapsado + Viewport do MFE */}
          <div style={{ display: 'flex', alignItems: 'stretch', width: '100%' }}>
            <aside
              aria-label={t('shellSidebarAria')}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 'var(--uai-spacing-xs)',
                boxSizing: 'border-box',
                width: 'var(--uai-width-side-menu-collapsed)',
                padding: 'var(--uai-spacing-md)',
                backgroundColor: 'var(--uai-surface-paper)',
                flexShrink: 0,
              }}
            >
              <UaiIconButton icon="sparkle-ai" variant="ghost" size="medium" aria-label={t('shellHomeAria')} />
              <UaiIconButton icon="builder-menu" variant="ghost" size="medium" aria-label={t('shellFlowsAria')} />
              <UaiIconButton icon="team" variant="ghost" size="medium" aria-label={t('shellAudienceAria')} />
            </aside>
            {mfeContent}
          </div>
        </div>
      )}
    </UaiThemeProvider>
  );
};
