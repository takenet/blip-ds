import React, { useState, h, useEffect } from 'react';
import {
  BdsTable,
  BdsTableHeader,
  BdsTableRow,
  BdsTableTh,
  BdsTableBody,
  BdsTableCell,
  BdsTypo,
  BdsPagination,
  BdsChipTag,
  BdsCard,
  BdsCardHeader,
  BdsCardTitle,
  BdsGrid,
  BdsCardSubtitle,
  BdsCardBody,
  BdsList,
  BdsListItem,
} from '../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../.storybook/Localization';

export default {
  title: 'BDS Snippets/Pagination',
};

const COPY = {
  en: {
    colId: 'Id',
    colProducts: 'Products',
    colPrice: 'Price',
    colBrand: 'Brand',
    colStock: 'Stock',
    colCategory: 'Category',
    colAvailability: 'Availability',
    available: 'available',
    unavailable: 'unavailable',
    catElectronics: 'Electronics',
    catComputers: 'Computers',
    catBooks: 'Books',
    catAccessories: 'Accessories',
    catAppliances: 'Appliances',
    catBeauty: 'Beauty',
    prodPhone: 'Smartphone',
    prodLaptop: 'Laptop',
    prodBooks: 'Books',
    prodTablet: 'Tablet',
    prodHeadphones: 'Headphones',
    prodMonitor: 'Monitor',
    prodCamera: 'Camera',
    prodKeyboard: 'Keyboard',
    prodMouse: 'Mouse',
    prodPrinter: 'Printer',
    prodMicrowave: 'Microwave',
    prodFridge: 'Refrigerator',
    prodStove: 'Stove',
    prodVacuum: 'Vacuum Cleaner',
    prodMixer: 'Mixer',
    prodFryer: 'Air Fryer',
    prodCoffeeMaker: 'Coffee Maker',
    prodSandwichMaker: 'Sandwich Maker',
    prodToaster: 'Toaster',
    prodBlender: 'Blender',
    prodSewingMachine: 'Sewing Machine',
    prodHairBrush: 'Hair Brush',
    prodHairDryer: 'Hair Dryer',
    prodFlatIron: 'Hair Straightener',
    prodMakeupKit: 'Makeup Kit',
    prodPerfume: 'Perfume',
    prodFaceCream: 'Face Cream',
    prodDeodorant: 'Deodorant',
    prodShampoo: 'Shampoo',
    prodConditioner: 'Conditioner',
    prodSoap: 'Soap',
    prodHandCream: 'Hand Cream',
    prodFoundation: 'Foundation',
    prodConcealer: 'Concealer',
  },
  'pt-BR': {
    colId: 'Id',
    colProducts: 'Produtos',
    colPrice: 'Valor',
    colBrand: 'Marca',
    colStock: 'Estoque',
    colCategory: 'Categoria',
    colAvailability: 'Disponibilidade',
    available: 'disponível',
    unavailable: 'indisponível',
    catElectronics: 'Eletrônicos',
    catComputers: 'Computadores',
    catBooks: 'Livros',
    catAccessories: 'Acessórios',
    catAppliances: 'Eletrodomésticos',
    catBeauty: 'Beleza',
    prodPhone: 'Celular',
    prodLaptop: 'Notebook',
    prodBooks: 'Livros',
    prodTablet: 'Tablet',
    prodHeadphones: 'Headphones',
    prodMonitor: 'Monitor',
    prodCamera: 'Câmera',
    prodKeyboard: 'Teclado',
    prodMouse: 'Mouse',
    prodPrinter: 'Impressora',
    prodMicrowave: 'Micro-ondas',
    prodFridge: 'Geladeira',
    prodStove: 'Fogão',
    prodVacuum: 'Aspirador de pó',
    prodMixer: 'Batedeira',
    prodFryer: 'Fritadeira',
    prodCoffeeMaker: 'Cafeteira',
    prodSandwichMaker: 'Sanduicheira',
    prodToaster: 'Torradeira',
    prodBlender: 'Liquidificador',
    prodSewingMachine: 'Máquina de costura',
    prodHairBrush: 'Escova de cabelo',
    prodHairDryer: 'Secador de cabelo',
    prodFlatIron: 'Chapinha',
    prodMakeupKit: 'Kit de maquiagem',
    prodPerfume: 'Perfume',
    prodFaceCream: 'Creme para o rosto',
    prodDeodorant: 'Desodorante',
    prodShampoo: 'Shampoo',
    prodConditioner: 'Condicionador',
    prodSoap: 'Sabonete',
    prodHandCream: 'Creme para as mãos',
    prodFoundation: 'Base',
    prodConcealer: 'Corretivo',
  },
  es: {
    colId: 'Id',
    colProducts: 'Productos',
    colPrice: 'Precio',
    colBrand: 'Marca',
    colStock: 'Inventario',
    colCategory: 'Categoría',
    colAvailability: 'Disponibilidad',
    available: 'disponible',
    unavailable: 'no disponible',
    catElectronics: 'Electrónica',
    catComputers: 'Computadoras',
    catBooks: 'Libros',
    catAccessories: 'Accesorios',
    catAppliances: 'Electrodomésticos',
    catBeauty: 'Belleza',
    prodPhone: 'Teléfono móvil',
    prodLaptop: 'Portátil',
    prodBooks: 'Libros',
    prodTablet: 'Tableta',
    prodHeadphones: 'Auriculares',
    prodMonitor: 'Monitor',
    prodCamera: 'Cámara',
    prodKeyboard: 'Teclado',
    prodMouse: 'Ratón',
    prodPrinter: 'Impresora',
    prodMicrowave: 'Microondas',
    prodFridge: 'Refrigerador',
    prodStove: 'Estufa',
    prodVacuum: 'Aspiradora',
    prodMixer: 'Batidora',
    prodFryer: 'Freidora',
    prodCoffeeMaker: 'Cafetera',
    prodSandwichMaker: 'Sandwichera',
    prodToaster: 'Tostadora',
    prodBlender: 'Licuadora',
    prodSewingMachine: 'Máquina de coser',
    prodHairBrush: 'Cepillo de cabello',
    prodHairDryer: 'Secador de cabello',
    prodFlatIron: 'Plancha de cabello',
    prodMakeupKit: 'Kit de maquillaje',
    prodPerfume: 'Perfume',
    prodFaceCream: 'Crema facial',
    prodDeodorant: 'Desodorante',
    prodShampoo: 'Champú',
    prodConditioner: 'Acondicionador',
    prodSoap: 'Jabón',
    prodHandCream: 'Crema para manos',
    prodFoundation: 'Base de maquillaje',
    prodConcealer: 'Corrector',
  },
};

const PRODUCT_ROWS = [
  { id: 1, prodKey: 'prodPhone', valor: '1500,00', available: true, marca: 'Samsung', estoque: 10, catKey: 'catElectronics' },
  { id: 2, prodKey: 'prodLaptop', valor: '4000,00', available: false, marca: 'Dell', estoque: 5, catKey: 'catComputers' },
  { id: 3, prodKey: 'prodBooks', valor: '60,00', available: true, marca: 'Penguin', estoque: 20, catKey: 'catBooks' },
  { id: 4, prodKey: 'prodTablet', valor: '1200,00', available: true, marca: 'Apple', estoque: 15, catKey: 'catElectronics' },
  { id: 5, prodKey: 'prodHeadphones', valor: '350,00', available: false, marca: 'Sony', estoque: 8, catKey: 'catAccessories' },
  { id: 6, prodKey: 'prodMonitor', valor: '800,00', available: true, marca: 'LG', estoque: 12, catKey: 'catComputers' },
  { id: 7, prodKey: 'prodCamera', valor: '2500,00', available: true, marca: 'Canon', estoque: 7, catKey: 'catElectronics' },
  { id: 8, prodKey: 'prodKeyboard', valor: '150,00', available: true, marca: 'Microsoft', estoque: 25, catKey: 'catAccessories' },
  { id: 9, prodKey: 'prodMouse', valor: '80,00', available: true, marca: 'Logitech', estoque: 30, catKey: 'catAccessories' },
  { id: 10, prodKey: 'prodPrinter', valor: '600,00', available: false, marca: 'HP', estoque: 4, catKey: 'catComputers' },
  { id: 11, prodKey: 'prodMicrowave', valor: '400,00', available: true, marca: 'Electrolux', estoque: 14, catKey: 'catAppliances' },
  { id: 12, prodKey: 'prodFridge', valor: '2000,00', available: true, marca: 'Brastemp', estoque: 6, catKey: 'catAppliances' },
  { id: 13, prodKey: 'prodStove', valor: '900,00', available: true, marca: 'Consul', estoque: 9, catKey: 'catAppliances' },
  { id: 14, prodKey: 'prodVacuum', valor: '350,00', available: true, marca: 'Philips', estoque: 11, catKey: 'catAppliances' },
  { id: 15, prodKey: 'prodMixer', valor: '200,00', available: false, marca: 'Mondial', estoque: 3, catKey: 'catAppliances' },
  { id: 16, prodKey: 'prodFryer', valor: '300,00', available: true, marca: 'Arno', estoque: 13, catKey: 'catAppliances' },
  { id: 17, prodKey: 'prodCoffeeMaker', valor: '120,00', available: true, marca: 'Nespresso', estoque: 18, catKey: 'catAppliances' },
  { id: 18, prodKey: 'prodSandwichMaker', valor: '100,00', available: false, marca: 'Black+Decker', estoque: 6, catKey: 'catAppliances' },
  { id: 19, prodKey: 'prodToaster', valor: '80,00', available: true, marca: 'Cadence', estoque: 20, catKey: 'catAppliances' },
  { id: 20, prodKey: 'prodBlender', valor: '180,00', available: true, marca: 'Arno', estoque: 15, catKey: 'catAppliances' },
  { id: 21, prodKey: 'prodSewingMachine', valor: '700,00', available: true, marca: 'Singer', estoque: 8, catKey: 'catAppliances' },
  { id: 22, prodKey: 'prodHairBrush', valor: '60,00', available: true, marca: 'Philips', estoque: 22, catKey: 'catBeauty' },
  { id: 23, prodKey: 'prodHairDryer', valor: '150,00', available: true, marca: 'Taiff', estoque: 12, catKey: 'catBeauty' },
  { id: 24, prodKey: 'prodFlatIron', valor: '100,00', available: true, marca: 'Gama', estoque: 16, catKey: 'catBeauty' },
  { id: 25, prodKey: 'prodMakeupKit', valor: '250,00', available: true, marca: 'Maybelline', estoque: 10, catKey: 'catBeauty' },
  { id: 26, prodKey: 'prodPerfume', valor: '180,00', available: false, marca: 'Dior', estoque: 5, catKey: 'catBeauty' },
  { id: 27, prodKey: 'prodFaceCream', valor: '80,00', available: true, marca: "L'Oréal", estoque: 25, catKey: 'catBeauty' },
  { id: 28, prodKey: 'prodDeodorant', valor: '30,00', available: true, marca: 'Nivea', estoque: 40, catKey: 'catBeauty' },
  { id: 29, prodKey: 'prodShampoo', valor: '50,00', available: true, marca: 'Pantene', estoque: 30, catKey: 'catBeauty' },
  { id: 30, prodKey: 'prodConditioner', valor: '50,00', available: true, marca: 'Elseve', estoque: 28, catKey: 'catBeauty' },
  { id: 31, prodKey: 'prodSoap', valor: '20,00', available: true, marca: 'Dove', estoque: 50, catKey: 'catBeauty' },
  { id: 32, prodKey: 'prodHandCream', valor: '35,00', available: true, marca: 'Avon', estoque: 20, catKey: 'catBeauty' },
  { id: 33, prodKey: 'prodFoundation', valor: '120,00', available: true, marca: 'MAC', estoque: 18, catKey: 'catBeauty' },
  { id: 34, prodKey: 'prodConcealer', valor: '90,00', available: true, marca: 'Clinique', estoque: 22, catKey: 'catBeauty' },
];

export const TableWithPagination = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  const heading = [
    t('colId'),
    t('colProducts'),
    t('colPrice'),
    t('colBrand'),
    t('colStock'),
    t('colCategory'),
    t('colAvailability'),
  ];

  const numberPerPage = [5, 10, 20];

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(numberPerPage[0]);

  const [paginatedData, setPaginatedData] = useState(PRODUCT_ROWS);

  useEffect(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    setPaginatedData(PRODUCT_ROWS.slice(startIndex, endIndex));
  }, [currentPage, itemsPerPage]);

  const handlePaginationChange = (event) => {
    setCurrentPage(event.detail);
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage.detail);
    setCurrentPage(1);
  };

  return (
    <BdsGrid xxs="12" gap="2" direction="column">
      <BdsTable scrollable={true}>
        <BdsTableHeader>
          <BdsTableRow>
            {heading.map((item, index) => (
              <BdsTableTh key={index}>{item}</BdsTableTh>
            ))}
          </BdsTableRow>
        </BdsTableHeader>
        <BdsTableBody>
          {paginatedData.map((row, index) => (
            <BdsTableRow key={index}>
              <BdsTableCell>
                <BdsTypo variant="fs-14">{row.id}</BdsTypo>
              </BdsTableCell>
              <BdsTableCell>
                <BdsTypo variant="fs-14">{t(row.prodKey)}</BdsTypo>
              </BdsTableCell>
              <BdsTableCell>
                <BdsTypo variant="fs-14">{row.valor}</BdsTypo>
              </BdsTableCell>
              <BdsTableCell>
                <BdsTypo variant="fs-14">{row.marca}</BdsTypo>
              </BdsTableCell>
              <BdsTableCell>
                <BdsTypo variant="fs-14">{row.estoque}</BdsTypo>
              </BdsTableCell>
              <BdsTableCell>
                <BdsTypo variant="fs-14">{t(row.catKey)}</BdsTypo>
              </BdsTableCell>
              <BdsTableCell>
                {row.available ? (
                  <BdsChipTag key={row.id} color="success">
                    {t('available')}
                  </BdsChipTag>
                ) : (
                  <BdsChipTag key={row.id} color="danger">
                    {t('unavailable')}
                  </BdsChipTag>
                )}
              </BdsTableCell>
            </BdsTableRow>
          ))}
        </BdsTableBody>
      </BdsTable>
      <BdsPagination
        numberItems={PRODUCT_ROWS.length}
        itemsPage={numberPerPage}
        startedPage={1}
        pageCounter={true}
        onBdsPaginationChange={handlePaginationChange}
        onBdsItemsPerPageChange={handleItemsPerPageChange}
      />
    </BdsGrid>
  );
};

export const CardsWithPagination = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  const numberPerPage = [5, 10, 20];

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(numberPerPage[0]);

  const [paginatedData, setPaginatedData] = useState(PRODUCT_ROWS);

  useEffect(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    setPaginatedData(PRODUCT_ROWS.slice(startIndex, endIndex));
  }, [currentPage, itemsPerPage]);

  const handlePaginationChange = (event) => {
    setCurrentPage(event.detail);
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage.detail);
    setCurrentPage(1);
  };

  return (
    <BdsGrid gap={2} direction="column" xxs="12">
      <BdsGrid direction="row" gap="3" justifyContent="flex-start" flexWrap="wrap">
        {paginatedData.map((obj, index) => (
          <BdsGrid xxs="2" key={index}>
            <BdsCard width="100%">
              <BdsCardHeader>
                <BdsGrid direction="column">
                  <BdsCardTitle text={t(obj.prodKey)} />
                  <BdsCardSubtitle text={obj.marca} />
                </BdsGrid>
              </BdsCardHeader>
              <BdsCardBody>
                <BdsTypo>{`R$${obj.valor}`}</BdsTypo>
              </BdsCardBody>
            </BdsCard>
          </BdsGrid>
        ))}
      </BdsGrid>
      <BdsPagination
        numberItems={PRODUCT_ROWS.length}
        itemsPage={numberPerPage}
        startedPage={1}
        pageCounter={true}
        onBdsPaginationChange={handlePaginationChange}
        onBdsItemsPerPageChange={handleItemsPerPageChange}
      />
    </BdsGrid>
  );
};

export const ListWithPagination = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  const numberPerPage = [5, 10, 20];

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(numberPerPage[0]);

  const [paginatedData, setPaginatedData] = useState(PRODUCT_ROWS);

  useEffect(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    setPaginatedData(PRODUCT_ROWS.slice(startIndex, endIndex));
  }, [currentPage, itemsPerPage]);

  const handlePaginationChange = (event) => {
    setCurrentPage(event.detail);
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage.detail);
    setCurrentPage(1);
  };

  return (
    <BdsGrid gap={2} direction="column" xxs="12">
      <BdsGrid direction="row" gap="3" justifyContent="flex-start" flexWrap="wrap">
        <BdsList typeList="default">
          {paginatedData.map((obj, index) => (
            <BdsListItem key={obj.id} value={index}>
              <BdsTypo variant="fs-16">{`R$${obj.valor}`}</BdsTypo>
              <BdsTypo variant="fs-14">{obj.marca}</BdsTypo>
              {obj.available ? (
                <BdsChipTag key={index} color="success">
                  {t('available')}
                </BdsChipTag>
              ) : (
                <BdsChipTag key={index} color="danger">
                  {t('unavailable')}
                </BdsChipTag>
              )}
            </BdsListItem>
          ))}
        </BdsList>
      </BdsGrid>
      <BdsPagination
        numberItems={PRODUCT_ROWS.length}
        itemsPage={numberPerPage}
        startedPage={1}
        pageCounter={true}
        onBdsPaginationChange={handlePaginationChange}
        onBdsItemsPerPageChange={handleItemsPerPageChange}
      />
    </BdsGrid>
  );
};
