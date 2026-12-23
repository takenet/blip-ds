import { isLocale, LOCALES } from './locale-catalog.mjs';

// Keys are Storybook IDs, not display names, so component names and routes stay unchanged.
export const sidebarLabels = {
  'welcome--welcome': ['Welcome', 'Início', 'Inicio'],
  'getting-started': ['Getting Started', 'Primeiros passos', 'Primeros pasos'],
  guidelines: ['Guidelines', 'Diretrizes', 'Directrices'],
  integrations: ['Integrations', 'Integrações', 'Integraciones'],
  foundations: ['Foundations', 'Fundamentos', 'Fundamentos'],
  components: ['Components', 'Componentes', 'Componentes'],
  'patterns-snippets': ['Patterns & Snippets', 'Padrões e snippets', 'Patrones y snippets'],
  templates: ['Templates', 'Modelos', 'Plantillas'],
  releases: ['Releases', 'Lançamentos', 'Lanzamientos'],
  'components-visual-elements': ['Visual Elements', 'Elementos visuais', 'Elementos visuales'],
  'components-actions': ['Actions', 'Ações', 'Acciones'],
  'components-controls': ['Controls', 'Controles', 'Controles'],
  'components-inputs': ['Inputs', 'Entradas', 'Entradas'],
  'components-text-editors': ['Text Editors', 'Editores de texto', 'Editores de texto'],
  'components-selection': ['Selection', 'Seleção', 'Selección'],
  'components-navigation': ['Navigation', 'Navegação', 'Navegación'],
  'components-layout': ['Layout', 'Layout', 'Diseño'],
  'components-data-visualization': ['Data Visualization', 'Visualização de dados', 'Visualización de datos'],
  'components-overlays': ['Overlays', 'Camadas sobrepostas', 'Capas superpuestas'],
  'components-feedback': ['Feedback', 'Feedback', 'Comentarios'],
  'vamos-começar-instalação--installation': ['Installation', 'Instalação', 'Instalación'],
  'vamos-começar-configuração-de-estilo--visão-geral': ['Style configuration', 'Configuração de estilo', 'Configuración de estilos'],
  'vamos-começar-ds-no-angular-aplicação--visão-geral': ['DS in Angular', 'DS no Angular', 'DS en Angular'],
  'getting-started-ds-no-react': ['DS in React', 'DS no React', 'DS en React'],
  'vamos-começar-ds-no-react-aplicação--visão-geral': ['Overview', 'Visão geral', 'Resumen'],
  'vamos-começar-ds-no-react-estilização-do-projeto--visão-geral': ['Project styling', 'Estilização do projeto', 'Estilos del proyecto'],
  'vamos-começar-ds-no-vue-aplicação--visão-geral': ['DS in Vue', 'DS no Vue', 'DS en Vue'],
  'vamos-começar-utilizando-o-uai-no-figma--visão-geral': ['Using UAI in Figma', 'Utilizando o UAI no Figma', 'Uso de UAI en Figma'],
  'uai-foundation-guia-de-autoria--visão-geral': ['Authoring guide', 'Guia de autoria', 'Guía de creación'],
  'uai-foundation-guia-de-migração-bds-→-uai--visão-geral': ['BDS → UAI migration guide', 'Guia de migração BDS → UAI', 'Guía de migración BDS → UAI'],
  'uai-foundation-modelo-de-documentação--visão-geral': ['Documentation template', 'Modelo de documentação', 'Plantilla de documentación'],
  'integrações-tags-com-prefixo-micro-frontends--visão-geral': ['Prefixed tags (micro frontends)', 'Tags com prefixo (micro frontends)', 'Etiquetas con prefijo (micro frontends)'],
  'uai-foundation-colors--visão-geral': ['Colors', 'Cores', 'Colores'],
  'uai-foundation-typography--visão-geral': ['Typography', 'Tipografia', 'Tipografía'],
  'uai-foundation-layout--visão-geral': ['Layout', 'Layout', 'Diseño'],
  'uai-foundation-motion--visão-geral': ['Motion', 'Movimento', 'Movimiento'],
  'uai-foundation-elevation--visão-geral': ['Elevation', 'Elevação', 'Elevación'],
  'uai-foundation-icons--visão-geral': ['Icons', 'Ícones', 'Íconos'],
  'patterns-snippets-borda-de-controle': ['Control border', 'Borda de controle', 'Borde de control'],
  'patterns-snippets-cards-e-analytics': ['Cards and Analytics', 'Cards e Analytics', 'Cards y Analytics'],
  'uai-snippets-borda-de-controle--lado-a-lado': ['Light and dark side by side', 'Light e dark lado a lado', 'Light y dark lado a lado'],
  'getting-started-releases--releases': ['Overview', 'Visão geral', 'Resumen'],
  'vamos-começar-usar-temas-do-uai-design-system--visão-geral': ['Usage guide', 'Guia de uso', 'Guía de uso'],
  'uai-components-theme-provider--visão-geral': ['Component API', 'API do componente', 'API del componente'],
  'deprecated-bds-tokens': ['[deprecated] BDS Tokens', '[obsoleto] Tokens BDS', '[obsoleto] Tokens BDS'],
  'bds-components': ['[deprecated] BDS Components', '[obsoleto] Componentes BDS', '[obsoleto] Componentes BDS'],
  'bds-snippets': ['[deprecated] BDS Snippets', '[obsoleto] Snippets BDS', '[obsoleto] Snippets BDS'],
  'bds-templates': ['[deprecated] BDS Templates', '[obsoleto] Templates BDS', '[obsoleto] Plantillas BDS'],
};

export function sidebarLabel(item, locale) {
  if (!isLocale(locale)) throw new Error(`Unknown Storybook locale: ${locale}`);
  const translations = sidebarLabels[item.id];
  if (!translations) return item.name;
  const label = translations[LOCALES.indexOf(locale)];
  if (typeof label !== 'string' || !label.trim()) {
    throw new Error(`Missing Storybook sidebar translation: ${locale}.${item.id}`);
  }
  return label;
}
