import React, { useState, useEffect } from 'react';
import {
  BdsCard,
  BdsGrid,
  BdsTypo,
  BdsDivider,
  BdsCheckbox,
  BdsRadio,
  BdsRadioGroup,
  BdsCardHeader,
  BdsIcon,
} from '../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../.storybook/Localization';

export default {
  title: 'BDS Snippets/Cards',
};

const COPY = {
  en: {
    chatbotsList: 'Chatbot List',
    customerSatisfaction: 'Customer satisfaction',
    insufficientTitle: 'Insufficient',
    insufficientDesc: 'It looks like your experience was not as we expected.',
    neutralTitle: 'Neutral',
    neutralDesc: 'Thank you for your feedback, even though it was not an excellent experience.',
    highTitle: 'High',
    highDesc: 'We are happy to know you had a great experience!',
    selectNotifications: 'Select the types of notifications you want to receive:',
    emailsTitle: 'Emails',
    emailsDesc: 'Receive emails notifying you about news.',
    smsTitle: 'SMS',
    smsDesc: 'Receive account updates via SMS.',
    whatsappTitle: 'WhatsApp',
    whatsappDesc: 'Have a complete experience in chat.',
    selectPayment: 'Select your preferred payment method',
    creditCardTitle: 'Credit Card',
    creditCardDesc: 'Pay quickly and securely with your card, with installment options.',
    bankSlipTitle: 'Bank Slip',
    bankSlipDesc: 'Pay via bank slip with a due date.',
    paypalTitle: 'PayPal',
    paypalDesc: 'Pay with your PayPal account conveniently and securely.',
    cardBlockTitle: 'Card block title',
    cardBlockDesc:
      'A card component is a common structure for organizing and presenting content in a compact and visually appealing way. It typically includes elements such as a title, description, and actions, providing a quick overview of the content.',
    colProducts: 'Products',
    colPrice: 'Price',
    colBrand: 'Brand',
    colColor: 'Color',
    colAvailability: 'Availability',
    prodPhone: 'Smartphone',
    prodLaptop: 'Laptop',
    prodCamera: 'Camera',
    colorBlack: 'Black',
    colorSpaceGray: 'Space Gray',
    available: 'available',
    unavailable: 'unavailable',
    tertiaryButton: 'Tertiary Button',
    primaryButton: 'Primary Button',
  },
  'pt-BR': {
    chatbotsList: 'Lista de Chatbots',
    customerSatisfaction: 'Satisfação do cliente',
    insufficientTitle: 'Insuficiente',
    insufficientDesc: 'Parece que a sua experiência não foi como esperávamos.',
    neutralTitle: 'Neutra',
    neutralDesc: 'Agradecemos sua avaliação. Embora não tenha sido uma experiência excelente.',
    highTitle: 'Alta',
    highDesc: 'Ficamos felizes em saber que você teve uma ótima experiência!',
    selectNotifications: 'Selecione os tipos de notificações que deseja receber:',
    emailsTitle: 'E-mails',
    emailsDesc: 'Receba emails notificando novidades.',
    smsTitle: 'SMS',
    smsDesc: 'Receba via sms novidades da sua conta.',
    whatsappTitle: 'Whatsapp',
    whatsappDesc: 'Tenha uma experiência completa no chat.',
    selectPayment: 'Selecione o método de pagamento preferido',
    creditCardTitle: 'Cartão de Crédito',
    creditCardDesc: 'Pague de forma rápida e segura com seu cartão, com possibilidade de parcelamento.',
    bankSlipTitle: 'Boleto Bancário',
    bankSlipDesc: 'Pague via boleto bancário com prazo para vencimento.',
    paypalTitle: 'PayPal',
    paypalDesc: 'Pague com sua conta PayPal de forma prática e segura.',
    cardBlockTitle: 'Título do bloco de card',
    cardBlockDesc:
      'Um componente de card é uma estrutura comum para organizar e apresentar conteúdo de maneira compacta e visualmente atraente. Geralmente, inclui elementos como título, descrição e ações, fornecendo uma visão geral rápida do conteúdo.',
    colProducts: 'Produtos',
    colPrice: 'Valor',
    colBrand: 'Marca',
    colColor: 'Cor',
    colAvailability: 'Disponibilidade',
    prodPhone: 'Celular',
    prodLaptop: 'Notebook',
    prodCamera: 'Câmera',
    colorBlack: 'Preto',
    colorSpaceGray: 'Cinza Espacial',
    available: 'disponível',
    unavailable: 'indisponível',
    tertiaryButton: 'Botão Terciário',
    primaryButton: 'Botão Primário',
  },
  es: {
    chatbotsList: 'Lista de Chatbots',
    customerSatisfaction: 'Satisfacción del cliente',
    insufficientTitle: 'Insuficiente',
    insufficientDesc: 'Parece que tu experiencia no fue como esperábamos.',
    neutralTitle: 'Neutral',
    neutralDesc: 'Agradecemos tu evaluación, aunque no haya sido una experiencia excelente.',
    highTitle: 'Alta',
    highDesc: '¡Nos alegra saber que tuviste una excelente experiencia!',
    selectNotifications: 'Selecciona los tipos de notificaciones que deseas recibir:',
    emailsTitle: 'Correos electrónicos',
    emailsDesc: 'Recibe correos con notificaciones de novedades.',
    smsTitle: 'SMS',
    smsDesc: 'Recibe por SMS las novedades de tu cuenta.',
    whatsappTitle: 'WhatsApp',
    whatsappDesc: 'Vive una experiencia completa en el chat.',
    selectPayment: 'Selecciona el método de pago preferido',
    creditCardTitle: 'Tarjeta de Crédito',
    creditCardDesc: 'Paga de forma rápida y segura con tu tarjeta, con opción de cuotas.',
    bankSlipTitle: 'Comprobante Bancario',
    bankSlipDesc: 'Paga mediante comprobante bancario con fecha de vencimiento.',
    paypalTitle: 'PayPal',
    paypalDesc: 'Paga con tu cuenta PayPal de forma práctica y segura.',
    cardBlockTitle: 'Título del bloque de tarjeta',
    cardBlockDesc:
      'Un componente de tarjeta es una estructura común para organizar y presentar contenido de manera compacta y visualmente atractiva. Generalmente incluye elementos como título, descripción y acciones, ofreciendo una vista rápida del contenido.',
    colProducts: 'Productos',
    colPrice: 'Precio',
    colBrand: 'Marca',
    colColor: 'Color',
    colAvailability: 'Disponibilidad',
    prodPhone: 'Teléfono móvil',
    prodLaptop: 'Portátil',
    prodCamera: 'Cámara',
    colorBlack: 'Negro',
    colorSpaceGray: 'Gris Espacial',
    available: 'disponible',
    unavailable: 'no disponible',
    tertiaryButton: 'Botón Terciario',
    primaryButton: 'Botón Primario',
  },
};

export const BotsCardClickable = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  return (
    <bds-grid direction="column">
      <bds-card bg-color="surface-1" padding="4">
        <bds-grid>
          <bds-typo tag="h3" variant="fs-24" margin="false" bold="bold">
            {t('chatbotsList')}
          </bds-typo>
        </bds-grid>
        <bds-divider></bds-divider>
        <bds-grid direction="row" flex-wrap="wrap" gap="3">
          <bds-card clickable="true" width="188px" height="196px" bg-color="surface-0">
            <bds-grid
              style={{ textAlign: 'center' }}
              direction="column"
              xxs="12"
              height="100%"
              gap="1"
              justify-content="center"
              align-items="center"
            >
              <bds-icon type="logo" size="brand" name="blip-chat"></bds-icon>
              <bds-typo bold="bold">Blip Chat</bds-typo>
              <bds-typo>Builder</bds-typo>
            </bds-grid>
          </bds-card>

          <bds-card clickable="true" width="188px" height="196px" bg-color="surface-0">
            <bds-grid
              style={{ textAlign: 'center' }}
              direction="column"
              xxs="12"
              height="100%"
              gap="1"
              justify-content="center"
              align-items="center"
            >
              <bds-icon type="logo" size="brand" name="blip-chat"></bds-icon>
              <bds-typo bold="bold">Chatbot Maker</bds-typo>
              <bds-typo>Builder</bds-typo>
            </bds-grid>
          </bds-card>

          <bds-card clickable="true" width="188px" height="196px" bg-color="surface-0">
            <bds-grid
              style={{ textAlign: 'center' }}
              direction="column"
              xxs="12"
              height="100%"
              gap="1"
              justify-content="center"
              align-items="center"
            >
              <bds-icon type="logo" size="brand" name="blip-chat"></bds-icon>
              <bds-typo bold="bold">Blip Assistant</bds-typo>
              <bds-typo>Builder</bds-typo>
            </bds-grid>
          </bds-card>
        </bds-grid>
      </bds-card>
    </bds-grid>
  );
};

export const FeedbackCard = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  return (
    <bds-grid direction="column">
      <bds-card bg-color="surface-1" padding="4">
        <bds-grid>
          <bds-typo tag="h3" variant="fs-24" margin="false" bold="bold">
            {t('customerSatisfaction')}
          </bds-typo>
        </bds-grid>
        <bds-divider></bds-divider>
        <bds-card bg-color="surface-0">
          <bds-grid direction="row" flex-wrap="wrap" gap="3">
            <bds-card width="188px" height="196px" border-color="error" bg-color="surface-0">
              <bds-grid
                style={{ textAlign: 'center' }}
                direction="column"
                xxs="12"
                height="100%"
                gap="1"
                justify-content="center"
                align-items="center"
              >
                <bds-icon type="icon" size="brand" name="emoji-negative"></bds-icon>
                <bds-typo bold="bold">{t('insufficientTitle')}</bds-typo>
                <bds-typo variant="fs-12">{t('insufficientDesc')}</bds-typo>
              </bds-grid>
            </bds-card>

            <bds-card width="188px" height="196px" border-color="warning" bg-color="surface-0">
              <bds-grid
                style={{ textAlign: 'center' }}
                direction="column"
                xxs="12"
                height="100%"
                gap="1"
                justify-content="center"
                align-items="center"
              >
                <bds-icon type="icon" size="brand" name="emoji-neutral"></bds-icon>
                <bds-typo bold="bold">{t('neutralTitle')}</bds-typo>
                <bds-typo variant="fs-12">{t('neutralDesc')}</bds-typo>
              </bds-grid>
            </bds-card>

            <bds-card width="188px" height="196px" border-color="success" bg-color="surface-0">
              <bds-grid
                style={{ textAlign: 'center' }}
                direction="column"
                xxs="12"
                height="100%"
                gap="1"
                justify-content="center"
                align-items="center"
              >
                <bds-icon type="icon" size="brand" name="emoji"></bds-icon>
                <bds-typo bold="bold">{t('highTitle')}</bds-typo>
                <bds-typo variant="fs-12">{t('highDesc')}</bds-typo>
              </bds-grid>
            </bds-card>
          </bds-grid>
        </bds-card>
      </bds-card>
    </bds-grid>
  );
};

export const SelectableMultipleCards = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [checked, setChecked] = useState([false, false, false]);
  const [borderColors, setBorderColors] = useState(['surface-1', 'surface-1', 'surface-1']);

  const handleSelection = (index) => {
    const newChecked = [...checked];
    const newBorderColors = [...borderColors];

    newChecked[index] = !newChecked[index];
    newBorderColors[index] = newChecked[index] ? 'primary' : 'surface-1';

    setChecked(newChecked);
    setBorderColors(newBorderColors);
  };

  useEffect(() => {
    const newBorderColors = checked.map((isChecked) => (isChecked ? 'primary' : 'surface-1'));
    setBorderColors(newBorderColors);
  }, [checked]);

  return (
    <BdsCard bgColor="surface-1" padding="4">
      <BdsGrid>
        <BdsTypo tag="h3" variant="fs-24" margin="false" bold="bold">
          {t('selectNotifications')}
        </BdsTypo>
      </BdsGrid>
      <BdsDivider />
      <BdsGrid direction="row" flexWrap="wrap" gap="3">
        {/* Card 1 */}
        <BdsCard
          width="188px"
          height="196px"
          borderColor={borderColors[0]}
          bg-color="surface-0"
          selectable
          onClick={() => handleSelection(0)}
        >
          <BdsCardHeader>
            <BdsCheckbox
              id="checkbox1"
              name="checkbox1"
              checked={checked[0]}
              dataTest="checkbox1"
              onChange={() => handleSelection(0)}
            />
          </BdsCardHeader>
          <BdsGrid
            style={{ textAlign: 'center' }}
            direction="column"
            xxs="12"
            height="100%"
            gap="1"
            alignItems="center"
          >
            <BdsIcon name="email" size="medium" theme="outline" />
            <BdsTypo bold="bold">{t('emailsTitle')}</BdsTypo>
            <BdsTypo variant="fs-12">{t('emailsDesc')}</BdsTypo>
          </BdsGrid>
        </BdsCard>

        {/* Card 2 */}
        <BdsCard
          width="188px"
          height="196px"
          borderColor={borderColors[1]}
          bg-color="surface-0"
          selectable
          onClick={() => handleSelection(1)}
        >
          <BdsCardHeader>
            <BdsCheckbox
              id="checkbox2"
              name="checkbox2"
              checked={checked[1]}
              dataTest="checkbox2"
              onChange={() => handleSelection(1)}
            />
          </BdsCardHeader>
          <BdsGrid
            style={{ textAlign: 'center' }}
            direction="column"
            xxs="12"
            height="100%"
            gap="1"
            alignItems="center"
          >
            <BdsIcon name="sms" size="medium" theme="outline" />
            <BdsTypo bold="bold">{t('smsTitle')}</BdsTypo>
            <BdsTypo variant="fs-12">{t('smsDesc')}</BdsTypo>
          </BdsGrid>
        </BdsCard>

        {/* Card 3 */}
        <BdsCard
          width="188px"
          height="196px"
          borderColor={borderColors[2]}
          bg-color="surface-0"
          selectable
          onClick={() => handleSelection(2)}
        >
          <BdsCardHeader>
            <BdsCheckbox
              id="checkbox3"
              name="checkbox3"
              checked={checked[2]}
              dataTest="checkbox3"
              onChange={() => handleSelection(2)}
            />
          </BdsCardHeader>
          <BdsGrid
            style={{ textAlign: 'center' }}
            direction="column"
            xxs="12"
            height="100%"
            gap="1"
            alignItems="center"
          >
            <BdsIcon name="whatsapp" size="medium" theme="outline" />
            <BdsTypo bold="bold">{t('whatsappTitle')}</BdsTypo>
            <BdsTypo variant="fs-12">{t('whatsappDesc')}</BdsTypo>
          </BdsGrid>
        </BdsCard>
      </BdsGrid>
    </BdsCard>
  );
};

export const SelectableUniqueCards = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [selectedCard, setSelectedCard] = useState(undefined);

  const handleCardSelection = (value) => {
    setSelectedCard(value);
  };

  const handleCardClick = (value) => {
    setSelectedCard((prev) => (prev === value ? undefined : value));
  };

  return (
    <BdsCard bgColor="surface-1" padding="4">
      <BdsGrid>
        <BdsTypo tag="h3" variant="fs-24" margin="false" bold="bold">
          {t('selectPayment')}
        </BdsTypo>
      </BdsGrid>
      <BdsDivider />

      <BdsRadioGroup value={selectedCard} onBdsRadioGroupChange={(event) => handleCardSelection(event.detail.value)}>
        <BdsGrid direction="row" flexWrap="wrap" gap="3">
          {/* Card 1 */}
          <BdsCard
            width="188px"
            height="196px"
            borderColor={selectedCard === '1' ? 'primary' : 'surface-1'}
            bg-color="surface-0"
            selectable
            onClick={() => handleCardClick('1')}
          >
            <BdsCardHeader>
              <BdsRadio value="1" checked={selectedCard === '1'} name="satisfaction" dataTest="radio1" />
            </BdsCardHeader>
            <BdsGrid
              style={{ textAlign: 'center' }}
              direction="column"
              xxs="12"
              height="100%"
              gap="1"
              justifyContent="center"
              alignItems="center"
            >
              <BdsTypo bold="bold">{t('creditCardTitle')}</BdsTypo>
              <BdsTypo variant="fs-12">{t('creditCardDesc')}</BdsTypo>
            </BdsGrid>
          </BdsCard>

          {/* Card 2 */}
          <BdsCard
            width="188px"
            height="196px"
            borderColor={selectedCard === '2' ? 'primary' : 'surface-1'}
            bg-color="surface-0"
            selectable
            onClick={() => handleCardClick('2')}
          >
            <BdsCardHeader>
              <BdsRadio value="2" checked={selectedCard === '2'} name="satisfaction" dataTest="radio2" />
            </BdsCardHeader>
            <BdsGrid
              style={{ textAlign: 'center' }}
              direction="column"
              xxs="12"
              height="100%"
              gap="1"
              justifyContent="center"
              alignItems="center"
            >
              <BdsTypo bold="bold">{t('bankSlipTitle')}</BdsTypo>
              <BdsTypo variant="fs-12">{t('bankSlipDesc')}</BdsTypo>
            </BdsGrid>
          </BdsCard>

          {/* Card 3 */}
          <BdsCard
            width="188px"
            height="196px"
            borderColor={selectedCard === '3' ? 'primary' : 'surface-1'}
            bg-color="surface-0"
            selectable
            onClick={() => handleCardClick('3')}
          >
            <BdsCardHeader>
              <BdsRadio value="3" checked={selectedCard === '3'} name="satisfaction" dataTest="radio3" />
            </BdsCardHeader>
            <BdsGrid
              style={{ textAlign: 'center' }}
              direction="column"
              xxs="12"
              height="100%"
              gap="1"
              justifyContent="center"
              alignItems="center"
            >
              <BdsTypo bold="bold">{t('paypalTitle')}</BdsTypo>
              <BdsTypo variant="fs-12">{t('paypalDesc')}</BdsTypo>
            </BdsGrid>
          </BdsCard>
        </BdsGrid>
      </BdsRadioGroup>
    </BdsCard>
  );
};

export const CompleteCard = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  const DATA = [
    {
      id: 1,
      produto: t('prodPhone'),
      valor: '1500,00',
      available: true,
      marca: 'Samsung',
      modelo: 'Galaxy S20',
      cor: t('colorBlack'),
    },
    {
      id: 2,
      produto: t('prodLaptop'),
      valor: '4000,00',
      available: false,
      marca: 'Apple',
      modelo: 'MacBook Pro',
      cor: t('colorSpaceGray'),
    },
    {
      id: 3,
      produto: t('prodCamera'),
      valor: '800,00',
      available: true,
      marca: 'Canon',
      modelo: 'EOS Rebel T7',
      cor: t('colorBlack'),
    },
  ];

  const heading = [t('colProducts'), t('colPrice'), t('colBrand'), t('colColor'), t('colAvailability')];

  return (
    <bds-card height="fit-content" width="700px" bg-color="surface-0">
      <bds-grid direction="column" xxs="12" gap="3" justify-content="center" align-items="center">
        <bds-card-header align="flex-start">
          <bds-card-title text={t('cardBlockTitle')}></bds-card-title>
          <bds-icon theme="solid" size="medium" name="info"></bds-icon>
        </bds-card-header>

        <bds-grid direction="column" align-items="flex-start" gap="2">
          <bds-typo variant="fs-14">{t('cardBlockDesc')}</bds-typo>

          <bds-table>
            <bds-table-header>
              <bds-table-row>
                {heading.map((item, index) => {
                  return <bds-table-th key={index}>{item}</bds-table-th>;
                })}
              </bds-table-row>
            </bds-table-header>
            <bds-table-body>
              {DATA.map((row, index) => {
                return (
                  <bds-table-row key={index}>
                    <bds-table-cell>
                      <bds-typo variant="fs-14">{row.produto}</bds-typo>
                    </bds-table-cell>
                    <bds-table-cell>
                      <bds-typo variant="fs-14">{row.valor}</bds-typo>
                    </bds-table-cell>
                    <bds-table-cell>
                      <bds-typo variant="fs-14">{row.marca}</bds-typo>
                    </bds-table-cell>
                    <bds-table-cell>
                      <bds-typo variant="fs-14">{row.cor}</bds-typo>
                    </bds-table-cell>
                    <bds-table-cell>
                      {row.available ? (
                        <bds-chip-tag color="success">{t('available')}</bds-chip-tag>
                      ) : (
                        <bds-chip-tag color="danger">{t('unavailable')}</bds-chip-tag>
                      )}
                    </bds-table-cell>
                  </bds-table-row>
                );
              })}
            </bds-table-body>
          </bds-table>
        </bds-grid>
        <bds-card-footer align="flex-end">
          <bds-button size="standard" type="button" type-icon="icon" variant="tertiary">
            {t('tertiaryButton')}
          </bds-button>
          <bds-button size="standard" type="button" type-icon="icon" variant="primary">
            {t('primaryButton')}
          </bds-button>
        </bds-card-footer>
      </bds-grid>
    </bds-card>
  );
};
