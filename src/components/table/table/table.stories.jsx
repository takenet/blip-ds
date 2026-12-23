import React, { useState } from 'react';
import { useEffect } from 'react';
import {
  BdsChipTag,
  BdsTable,
  BdsTableBody,
  BdsTableCell,
  BdsTableHeader,
  BdsTableRow,
  BdsTypo,
  BdsTableTh,
} from '../../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../../.storybook/Localization';
import DocumentationTemplate from './table.mdx';

const COPY = {
  en: {
    id: 'ID',
    identifier: 'Identifier',
    products: 'Products',
    price: 'Price',
    availability: 'Availability',
    brand: 'Brand',
    stock: 'Stock',
    category: 'Category',
    phone: 'Phone',
    laptop: 'Laptop',
    books: 'Books',
    available: 'available',
    unavailable: 'unavailable',
    electronics: 'Electronics',
    computers: 'Computers',
  },
  'pt-BR': {
    id: 'id',
    identifier: 'Identificador',
    products: 'Produtos',
    price: 'Valor',
    availability: 'Disponibilidade',
    brand: 'Marca',
    stock: 'Estoque',
    category: 'Categoria',
    phone: 'Celular',
    laptop: 'Notebook',
    books: 'Livros',
    available: 'disponivel',
    unavailable: 'indisponivel',
    electronics: 'Eletrônicos',
    computers: 'Computadores',
  },
  es: {
    id: 'ID',
    identifier: 'Identificador',
    products: 'Productos',
    price: 'Precio',
    availability: 'Disponibilidad',
    brand: 'Marca',
    stock: 'Inventario',
    category: 'Categoría',
    phone: 'Teléfono',
    laptop: 'Portátil',
    books: 'Libros',
    available: 'disponible',
    unavailable: 'no disponible',
    electronics: 'Electrónica',
    computers: 'Computadoras',
  },
};

const getLocalizedData = (locale) => [
  {
    id: 1,
    produto: translate(COPY, 'phone', locale),
    valor: '1500,00',
    disponibilidade: 'disponivel',
    disponibilidadeLabel: translate(COPY, 'available', locale),
    marca: 'Samsung',
    estoque: 10,
    categoria: translate(COPY, 'electronics', locale),
  },
  {
    id: 2,
    produto: translate(COPY, 'laptop', locale),
    valor: '4000,00',
    disponibilidade: 'indisponivel',
    disponibilidadeLabel: translate(COPY, 'unavailable', locale),
    marca: 'Dell',
    estoque: 5,
    categoria: translate(COPY, 'computers', locale),
  },
  {
    id: 3,
    produto: translate(COPY, 'books', locale),
    valor: '60,00',
    disponibilidade: 'disponivel',
    disponibilidadeLabel: translate(COPY, 'available', locale),
    marca: 'Penguin',
    estoque: 20,
    categoria: translate(COPY, 'books', locale),
  },
];

export default {
  title: 'BDS Components/[deprecated] Table',
  parameters: {
    docs: {
      page: DocumentationTemplate,
    },
  },
};

const DATA = [
  {
    id: 1,
    produto: 'Celular',
    valor: '1500,00',
    disponibilidade: 'disponivel',
    marca: 'Samsung',
    estoque: 10,
    categoria: 'Eletrônicos',
  },
  {
    id: 2,
    produto: 'Notebook',
    valor: '4000,00',
    disponibilidade: 'indisponivel',
    marca: 'Dell',
    estoque: 5,
    categoria: 'Computadores',
  },
  {
    id: 3,
    produto: 'Livros',
    valor: '60,00',
    disponibilidade: 'disponivel',
    marca: 'Penguin',
    estoque: 20,
    categoria: 'Livros',
  },
];

const heading = ['id', 'Produtos', 'Valor', 'Disponibilidade', 'Marca', 'Estoque', 'Categoria'];

export const Properties = (args) => {
  const locale = useStorybookLocale();
  const rows = getLocalizedData(locale);
  const el = document.getElementsByClassName('sb-story');
  if (el.length !== 0) {
    el[0].style.height = '300px';
  }

  return (
    <bds-table id="table-default" scrollable={args.scrollable} dense-table={args.denseTable}>
      <bds-table-header>
        <bds-table-row>
          <bds-table-th justify-content="center">{translate(COPY, 'identifier', locale)}</bds-table-th>
          <bds-table-th>{translate(COPY, 'products', locale)}</bds-table-th>
          <bds-table-th>{translate(COPY, 'price', locale)}</bds-table-th>
          <bds-table-th>{translate(COPY, 'availability', locale)}</bds-table-th>
          <bds-table-th>{translate(COPY, 'brand', locale)}</bds-table-th>
          <bds-table-th justify-content="right">{translate(COPY, 'stock', locale)}</bds-table-th>
          <bds-table-th>{translate(COPY, 'category', locale)}</bds-table-th>
        </bds-table-row>
      </bds-table-header>
      <bds-table-body>
        {rows.map((row, index) => {
          return (
            <bds-table-row key={index}>
              <bds-table-cell justify-content="center">
                <bds-typo variant="fs-14">{row.id}</bds-typo>
              </bds-table-cell>
              <bds-table-cell>
                <bds-typo variant="fs-14">{row.produto}</bds-typo>
              </bds-table-cell>
              <bds-table-cell>
                <bds-typo variant="fs-14">{row.valor}</bds-typo>
              </bds-table-cell>
              <bds-table-cell type={args.type}>
                {row.disponibilidade === 'disponivel' ? (
                  <bds-chip-tag color="success">{row.disponibilidadeLabel}</bds-chip-tag>
                ) : (
                  <bds-chip-tag color="danger">{row.disponibilidadeLabel}</bds-chip-tag>
                )}
              </bds-table-cell>
              <bds-table-cell>
                <bds-typo variant="fs-14">{row.marca}</bds-typo>
              </bds-table-cell>
              <bds-table-cell justify-content="right">
                <bds-typo variant="fs-14">{row.estoque}</bds-typo>
              </bds-table-cell>
              <bds-table-cell>
                <bds-typo variant="fs-14">{row.categoria}</bds-typo>
              </bds-table-cell>
            </bds-table-row>
          );
        })}
      </bds-table-body>
    </bds-table>
  );
};

Properties.args = {
  denseTable: false,
  scrollable: false,
  type: 'custom',
};

Properties.argTypes = {
  scrollable: {
    table: {
      defaultValue: { summary: 'false' },
    },
    control: 'boolean',
  },
  denseTable: {
    table: {
      defaultValue: { summary: 'false' },
    },
    control: 'boolean',
  },
  type: {
    table: {
      defaultValue: { summary: 'empty' },
    },
    options: ['text', 'custom', 'action'],
    control: 'select',
  },
};

export const WebComponent = () => {
  const locale = useStorybookLocale();
  const rows = getLocalizedData(locale);

  const webHeading = [
    translate(COPY, 'id', locale),
    translate(COPY, 'products', locale),
    translate(COPY, 'price', locale),
    translate(COPY, 'availability', locale),
  ];

  return (
    <bds-table>
      <bds-table-header>
        <bds-table-row>
          {webHeading.map((item, index) => {
            return <bds-table-th key={index}>{item}</bds-table-th>;
          })}
        </bds-table-row>
      </bds-table-header>
      <bds-table-body>
        {rows.map((row, index) => {
          return (
            <bds-table-row key={index}>
              <bds-table-cell>
                <bds-typo variant="fs-14">{row.id}</bds-typo>
              </bds-table-cell>
              <bds-table-cell>
                <bds-typo variant="fs-14">{row.produto}</bds-typo>
              </bds-table-cell>
              <bds-table-cell>
                <bds-typo variant="fs-14">{row.valor}</bds-typo>
              </bds-table-cell>
              <bds-table-cell type="custom">
                {row.disponibilidade === 'disponivel' ? (
                  <bds-chip-tag color="success">{row.disponibilidadeLabel}</bds-chip-tag>
                ) : (
                  <bds-chip-tag color="danger">{row.disponibilidadeLabel}</bds-chip-tag>
                )}
              </bds-table-cell>
            </bds-table-row>
          );
        })}
      </bds-table-body>
    </bds-table>
  );
};

export const FrameworkReact = () => {
  return (
    <BdsTable>
      <BdsTableHeader>
        <BdsTableRow>
          {heading.map((item, index) => {
            return <BdsTableTh key={index}>{item}</BdsTableTh>;
          })}
        </BdsTableRow>
      </BdsTableHeader>
      <BdsTableBody>
        {DATA.map((row, index) => {
          return (
            <BdsTableRow key={index}>
              <BdsTableCell>
                <BdsTypo variant="fs-14">{row.id}</BdsTypo>
              </BdsTableCell>
              <BdsTableCell>
                <BdsTypo variant="fs-14">{row.produto}</BdsTypo>
              </BdsTableCell>
              <BdsTableCell>
                <BdsTypo variant="fs-14">{row.valor}</BdsTypo>
              </BdsTableCell>
              <BdsTableCell type="custom">
                {row.disponibilidade === 'disponivel' ? (
                  <BdsChipTag color="success">{row.disponibilidade}</BdsChipTag>
                ) : (
                  <BdsChipTag color="danger">{row.disponibilidade}</BdsChipTag>
                )}
              </BdsTableCell>
            </BdsTableRow>
          );
        })}
      </BdsTableBody>
    </BdsTable>
  );
};

export const TableSorting = () => {
  const locale = useStorybookLocale();
  const rows = getLocalizedData(locale);
  const sortHeading = [
    translate(COPY, 'id', locale),
    translate(COPY, 'products', locale),
    translate(COPY, 'price', locale),
    translate(COPY, 'availability', locale),
    translate(COPY, 'brand', locale),
    translate(COPY, 'stock', locale),
    translate(COPY, 'category', locale),
  ];
  const sortKeys = ['id', 'produto', 'valor', 'disponibilidade', 'marca', 'estoque', 'categoria'];
  const [arrow, setArrow] = useState('');
  const [sortedColumn, setSortedColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState(1);

  const toggleSort = (columnIndex) => {
    if (sortedColumn === columnIndex) {
      setSortDirection(-sortDirection);
      if (sortDirection === -1) {
        setArrow('asc');
      } else {
        setArrow('dsc');
      }
    } else {
      setSortedColumn(columnIndex);
      setSortDirection(1);
      if (sortDirection === -1) {
        setArrow('dsc');
      } else {
        setArrow('asc');
      }
    }
  };

  const sortedData =
    sortedColumn !== null
      ? [...rows].sort((a, b) => {
          const valA = a[sortKeys[sortedColumn]];
          const valB = b[sortKeys[sortedColumn]];

          console.log(sortedColumn);

          if (valA < valB) return -sortDirection;
          if (valA > valB) return sortDirection;
          return 0;
        })
      : rows;

  return (
    <bds-table>
      <bds-table-header>
        <bds-table-row>
          {sortHeading.map((item, index) => {
            return (
              <bds-table-th
                onClick={() => toggleSort(index)}
                sortable={sortedColumn === index ? true : false}
                arrow={arrow}
                key={index}
              >
                {item}
              </bds-table-th>
            );
          })}
        </bds-table-row>
      </bds-table-header>
      <bds-table-body>
        {sortedData.map((row, index) => {
          console.log(sortedColumn);
          return (
            <bds-table-row key={index}>
              <bds-table-cell>
                <bds-typo variant="fs-14" bold={sortedColumn === 0 ? 'bold' : 'regular'}>
                  {row.id}
                </bds-typo>
              </bds-table-cell>
              <bds-table-cell>
                <bds-typo variant="fs-14" bold={sortedColumn === 1 ? 'bold' : 'regular'}>
                  {row.produto}
                </bds-typo>
              </bds-table-cell>
              <bds-table-cell>
                <bds-typo variant="fs-14" bold={sortedColumn === 2 ? 'bold' : 'regular'}>
                  {row.valor}
                </bds-typo>
              </bds-table-cell>
              <bds-table-cell type="custom">
                {row.disponibilidade === 'disponivel' ? (
                  <bds-chip-tag color="success">{row.disponibilidadeLabel}</bds-chip-tag>
                ) : (
                  <bds-chip-tag color="danger">{row.disponibilidadeLabel}</bds-chip-tag>
                )}
              </bds-table-cell>
            </bds-table-row>
          );
        })}
      </bds-table-body>
    </bds-table>
  );
};
