import React from 'react';
import {
  BdsTypo,
  BdsGrid,
  BdsSidebar,
  BdsNavTree,
  BdsNavTreeGroup,
  BdsNavTreeItem,
  BdsIcon,
  BdsButton,
  BdsInput,
  BdsPaper,
  BdsTooltip
} from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';

export default {
  id: 'templates-portal-sidebar-content',
  title: 'BDS Templates/Portal/[deprecated] Sidebar + Content',
};

const COPY = {
  en: {
    navTitle: 'Title',
    navDescription: 'Brief description',
    pageTitle: 'Page title 24px-h3, Bold',
    actionButton: 'Verb + complement',
    searchPlaceholder: 'Type the name of the product you are looking for',
    card1Title: 'Card 1 title, $fs-20-h4/Bold',
    card1Tooltip: 'Top Center',
    card1Subtitle: 'Card 1 subtitle, explaining content',
    card2Title: 'Card 2 title, $fs-20-h4/Bold',
    card3Title: 'Card 3 title, $fs-20-h4/Bold',
  },
  'pt-BR': {
    navTitle: 'Título',
    navDescription: 'Breve descrição',
    pageTitle: 'Título da página 24px-h3, Bold',
    actionButton: 'Verbo + complemento',
    searchPlaceholder: 'Digite o nome do produto que está procurando',
    card1Title: 'Título do card 1, $fs-20-h4/Bold',
    card1Tooltip: 'Superior central',
    card1Subtitle: 'Subtítulo do card 1, explicando conteúdo',
    card2Title: 'Título do card 2, $fs-20-h4/Bold',
    card3Title: 'Título do card 3, $fs-20-h4/Bold',
  },
  es: {
    navTitle: 'Título',
    navDescription: 'Breve descripción',
    pageTitle: 'Título de la página 24px-h3, Bold',
    actionButton: 'Verbo + complemento',
    searchPlaceholder: 'Escribe el nombre del producto que estás buscando',
    card1Title: 'Título de la tarjeta 1, $fs-20-h4/Bold',
    card1Tooltip: 'Superior centro',
    card1Subtitle: 'Subtítulo de la tarjeta 1, explicando el contenido',
    card2Title: 'Título de la tarjeta 2, $fs-20-h4/Bold',
    card3Title: 'Título de la tarjeta 3, $fs-20-h4/Bold',
  },
};

export const SidebarContent = (args) => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  return (
    <BdsGrid direction='row' xxs='12' height='100%'>
      {/* Sidebar */}
      <BdsGrid>
        <BdsSidebar width="310px" type='fixed' background='surface-1'>
          <BdsGrid slot='body'>
            <BdsNavTreeGroup collapse="single">
              <BdsNavTree text={t('navTitle')} secondaryText={t('navDescription')}></BdsNavTree>
              <BdsNavTree text={t('navTitle')} secondaryText={t('navDescription')}></BdsNavTree>
              <BdsNavTree text={t('navTitle')} secondaryText={t('navDescription')} icon='heart'>
                <BdsNavTreeItem text={t('navTitle')}></BdsNavTreeItem>
                <BdsNavTreeItem text={t('navTitle')}></BdsNavTreeItem>
                <BdsNavTreeItem text={t('navTitle')}>
                  <BdsNavTreeItem text={t('navTitle')}>
                    <BdsNavTreeItem text={t('navTitle')}></BdsNavTreeItem>
                  </BdsNavTreeItem>
                </BdsNavTreeItem>
              </BdsNavTree>
              <BdsNavTree text={t('navTitle')} secondaryText={t('navDescription')}>
                <BdsNavTreeItem text={t('navTitle')}></BdsNavTreeItem>
              </BdsNavTree>
            </BdsNavTreeGroup>
          </BdsGrid>
        </BdsSidebar>
      </BdsGrid>
      <BdsGrid bgColor='color-surface-2' xxs='auto'>
        <BdsGrid container xxs='12' direction='column'>
          <BdsGrid margin='x-auto' padding='y-4' justifyContent='space-between' xxs='12'>
            <BdsGrid direction='row' alignItems='center' gap="1">
              <BdsButton iconLeft='arrow-left' color='content' variant='text'></BdsButton>
              <BdsTypo variant='fs-24' bold='bold' margin="false">{t('pageTitle')}</BdsTypo>
            </BdsGrid>
            <BdsGrid gap='2'>
              <BdsButton iconLeft='info' variant='outline' color='content'></BdsButton>
              <BdsButton variant='outline' color='content'>{t('actionButton')}</BdsButton>
              <BdsButton>{t('actionButton')}</BdsButton>
            </BdsGrid>
          </BdsGrid>
          <BdsGrid xxs='6' margin='y-4'>
            <BdsInput placeholder={t('searchPlaceholder')} icon='search'></BdsInput>
          </BdsGrid>
          <BdsGrid margin='y-4' flexWrap='wrap'>
            <BdsGrid xxs='6' height='260px'>
              <BdsPaper width='100%'>
                <BdsGrid padding='2' direction='column'>
                  <BdsGrid alignItems='center' gap='1'>
                    <BdsTypo variant='fs-20' bold='bold' margin='false'>{t('card1Title')}</BdsTypo>
                    <BdsTooltip tooltipText={t('card1Tooltip')}><BdsIcon name='info' size='x-small'></BdsIcon></BdsTooltip>
                  </BdsGrid>
                  <BdsGrid>
                    <BdsTypo>{t('card1Subtitle')}</BdsTypo>
                  </BdsGrid>
                </BdsGrid>
              </BdsPaper>
            </BdsGrid>
            <BdsGrid xxs='6' height='260px'>
              <BdsPaper width='100%'>
                <BdsGrid padding='2' direction='column'>
                  <BdsGrid alignItems='center' gap='1'>
                    <BdsTypo variant='fs-20' bold='bold' margin='false'>{t('card2Title')}</BdsTypo>
                  </BdsGrid>
                </BdsGrid>
              </BdsPaper>
            </BdsGrid>
            <BdsGrid xxs='12' padding='t-2' height='260px'>
              <BdsPaper width='100%'>
                <BdsGrid padding='2' direction='column'>
                  <BdsGrid alignItems='center' gap='1'>
                    <BdsTypo variant='fs-20' bold='bold' margin='false'>{t('card3Title')}</BdsTypo>
                  </BdsGrid>
                </BdsGrid>
              </BdsPaper>
            </BdsGrid>
          </BdsGrid>

        </BdsGrid>

      </BdsGrid>
    </BdsGrid>
  );
};