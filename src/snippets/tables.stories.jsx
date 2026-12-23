import React, { useState, useEffect } from 'react';
import {
  BdsChipTag,
  BdsTable,
  BdsTableBody,
  BdsTableCell,
  BdsTableHeader,
  BdsTableRow,
  BdsTypo,
  BdsTableTh,
  BdsCheckbox,
  BdsGrid,
} from '../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../.storybook/Localization';

export default {
  title: 'BDS Snippets/Tables',
};

const COPY = {
  en: {
    colId: 'Id',
    colProducts: 'Products',
    colPrice: 'Price',
    colBrand: 'Brand',
    colModel: 'Model',
    colColor: 'Color',
    colAvailability: 'Availability',
    colReleaseYear: 'Release Year',
    colWeight: 'Weight',
    colRam: 'RAM Memory',
    colUser: 'User',
    colAge: 'Age',
    colMaritalStatus: 'Marital Status',
    colProfession: 'Profession',
    colStatus: 'Status',
    colName: 'Name',
    colFirstTicketDate: 'First ticket handled date',
    prodPhone: 'Smartphone',
    prodLaptop: 'Laptop',
    prodCamera: 'Camera',
    prodSmartwatch: 'Smartwatch',
    prodSmartTv: 'Smart TV',
    prodHeadphones: 'Headphones',
    prodBooks: 'Books',
    colorBlack: 'Black',
    colorSpaceGray: 'Space Gray',
    available: 'available',
    unavailable: 'unavailable',
    maritalSingle: 'Single',
    maritalMarried: 'Married',
    profTeacher: 'Teacher',
    profDoctor: 'Doctor',
    profDesigner: 'Designer',
    profEngineer: 'Engineer',
    profLawyer: 'Lawyer',
    profGraphicDesigner: 'Graphic Designer',
    profAccountant: 'Accountant',
    statusActive: 'Active',
    statusInactive: 'Inactive',
    filterPlaceholder: 'Filter...',
    descPhone:
      'Smartphone description, including model, brand, and technical specifications. This smartphone features advanced capabilities such as a high-resolution camera, fast processor, and crisp display. Available in multiple colors and sizes with flexible payment options, warranty, and return policy.',
    descLaptop:
      'Laptop description, including brand, model, and detailed specs. This laptop delivers exceptional performance with a powerful processor, ample storage, and high-resolution display. Currently unavailable due to high demand; stay tuned for upcoming promotions and discounts.',
    descBooks:
      'Description of available books, including author, title, and literary genre. With a wide variety of engaging and informative titles, these books offer a great reading experience for all tastes, from captivating fiction to academic works.',
    none: 'None',
    all: 'All',
    selected: 'Selected',
    selectAll: 'Select All',
    share: 'Share',
    edit: 'Edit',
    delete: 'Delete',
  },
  'pt-BR': {
    colId: 'Id',
    colProducts: 'Produtos',
    colPrice: 'Valor',
    colBrand: 'Marca',
    colModel: 'Modelo',
    colColor: 'Cor',
    colAvailability: 'Disponibilidade',
    colReleaseYear: 'Ano de Lançamento',
    colWeight: 'Peso',
    colRam: 'Memória RAM',
    colUser: 'Usuário',
    colAge: 'Idade',
    colMaritalStatus: 'Estado Civil',
    colProfession: 'Profissão',
    colStatus: 'Status',
    colName: 'Nome',
    colFirstTicketDate: 'Data do primeiro ticket atendido',
    prodPhone: 'Celular',
    prodLaptop: 'Notebook',
    prodCamera: 'Câmera',
    prodSmartwatch: 'Smartwatch',
    prodSmartTv: 'Smart TV',
    prodHeadphones: 'Fones de Ouvido',
    prodBooks: 'Livros',
    colorBlack: 'Preto',
    colorSpaceGray: 'Cinza Espacial',
    available: 'disponível',
    unavailable: 'indisponível',
    maritalSingle: 'Solteiro',
    maritalMarried: 'Casado',
    profTeacher: 'Professor',
    profDoctor: 'Médico',
    profDesigner: 'Designer',
    profEngineer: 'Engenheiro',
    profLawyer: 'Advogado',
    profGraphicDesigner: 'Designer gráfico',
    profAccountant: 'Contador',
    statusActive: 'Ativo',
    statusInactive: 'Desativado',
    filterPlaceholder: 'Filtrar...',
    descPhone:
      'Descrição do celular, incluindo modelo, marca e especificações técnicas. Este celular possui uma variedade de recursos avançados, como uma câmera de alta resolução, processador rápido e tela de alta qualidade. Ele está disponível em várias cores e tamanhos, e oferece opções flexíveis de pagamento. Com garantia e política de devolução, este celular é uma escolha popular entre os consumidores que buscam qualidade e desempenho.',
    descLaptop:
      'Descrição do notebook, incluindo marca, modelo e configurações detalhadas. Este notebook oferece um desempenho excepcional, com um processador potente, grande capacidade de armazenamento e uma tela de alta resolução. Embora a garantia estendida esteja disponível, este produto é atualmente indisponível devido à alta demanda. Fique atento às próximas promoções e descontos especiais para este notebook.',
    descBooks:
      'Descrição dos livros disponíveis, incluindo autor, título e gênero literário. Com uma variedade de títulos emocionantes e informativos, estes livros oferecem uma experiência de leitura envolvente para todos os gostos. Desde romances cativantes até obras acadêmicas, há algo para todos. Além disso, aproveite as promoções especiais, como descontos em compras de múltiplos livros, para expandir sua biblioteca pessoal.',
    none: 'Nenhum',
    all: 'Todos',
    selected: 'Selecionados',
    selectAll: 'Selecionar Todos',
    share: 'Compartilhar',
    edit: 'Editar',
    delete: 'Deletar',
  },
  es: {
    colId: 'Id',
    colProducts: 'Productos',
    colPrice: 'Precio',
    colBrand: 'Marca',
    colModel: 'Modelo',
    colColor: 'Color',
    colAvailability: 'Disponibilidad',
    colReleaseYear: 'Año de lanzamiento',
    colWeight: 'Peso',
    colRam: 'Memoria RAM',
    colUser: 'Usuario',
    colAge: 'Edad',
    colMaritalStatus: 'Estado civil',
    colProfession: 'Profesión',
    colStatus: 'Estado',
    colName: 'Nombre',
    colFirstTicketDate: 'Fecha del primer ticket atendido',
    prodPhone: 'Teléfono móvil',
    prodLaptop: 'Portátil',
    prodCamera: 'Cámara',
    prodSmartwatch: 'Reloj inteligente',
    prodSmartTv: 'Smart TV',
    prodHeadphones: 'Auriculares',
    prodBooks: 'Libros',
    colorBlack: 'Negro',
    colorSpaceGray: 'Gris Espacial',
    available: 'disponible',
    unavailable: 'no disponible',
    maritalSingle: 'Soltero',
    maritalMarried: 'Casado',
    profTeacher: 'Profesor',
    profDoctor: 'Médico',
    profDesigner: 'Diseñador',
    profEngineer: 'Ingeniero',
    profLawyer: 'Abogado',
    profGraphicDesigner: 'Diseñador gráfico',
    profAccountant: 'Contador',
    statusActive: 'Activo',
    statusInactive: 'Desactivado',
    filterPlaceholder: 'Filtrar...',
    descPhone:
      'Descripción del teléfono móvil, incluyendo modelo, marca y especificaciones técnicas. Cuenta con recursos avanzados como cámara de alta resolución, procesador rápido y pantalla de alta calidad. Disponible en varios colores y tamaños, con opciones flexibles de pago y garantía.',
    descLaptop:
      'Descripción del portátil, incluyendo marca, modelo y configuración detallada. Ofrece un rendimiento excepcional con un procesador potente, gran capacidad de almacenamiento y pantalla de alta resolución. Actualmente no disponible debido a la alta demanda.',
    descBooks:
      'Descripción de los libros disponibles, incluyendo autor, título y género literario. Con una variedad de títulos emocionantes e informativos, estos libros ofrecen una experiencia de lectura envolvente para todos los gustos.',
    none: 'Ninguno',
    all: 'Todos',
    selected: 'Seleccionados',
    selectAll: 'Seleccionar Todos',
    share: 'Compartir',
    edit: 'Editar',
    delete: 'Eliminar',
  },
};

export const TableDefault = () => {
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

  const heading = [
    t('colId'),
    t('colProducts'),
    t('colPrice'),
    t('colBrand'),
    t('colModel'),
    t('colColor'),
    t('colAvailability'),
  ];
  return (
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
                <bds-typo variant="fs-14">{row.id}</bds-typo>
              </bds-table-cell>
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
                <bds-typo variant="fs-14">{row.modelo}</bds-typo>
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
  );
};

export const TableWithComponents = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  const DATA = [
    { usuario: 'Marco Antônio', idade: '20', estadoCivil: t('maritalSingle'), profissao: t('profTeacher'), active: true },
    { usuario: 'Julia Alves', idade: '34', estadoCivil: t('maritalMarried'), profissao: t('profDoctor'), active: true },
    { usuario: 'Pedro Guimarães', idade: '46', estadoCivil: t('maritalSingle'), profissao: t('profDesigner'), active: false },
  ];

  const heading = [t('colUser'), t('colAge'), t('colMaritalStatus'), t('colProfession'), t('colStatus'), ''];

  return (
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
              <bds-table-cell type="action">
                <bds-avatar size="extra-small" name={row.usuario}></bds-avatar>
                <bds-typo variant="fs-14">{row.usuario}</bds-typo>
              </bds-table-cell>
              <bds-table-cell>
                <bds-typo variant="fs-14">{row.idade}</bds-typo>
              </bds-table-cell>
              <bds-table-cell>
                <bds-typo variant="fs-14">{row.estadoCivil}</bds-typo>
              </bds-table-cell>
              <bds-table-cell>{row.profissao}</bds-table-cell>
              <bds-table-cell>
                {row.active ? (
                  <bds-chip-tag color="success">{t('statusActive')}</bds-chip-tag>
                ) : (
                  <bds-chip-tag color="danger">{t('statusInactive')}</bds-chip-tag>
                )}
              </bds-table-cell>
              <bds-table-cell type="action">
                <bds-button-icon variant="secondary" size="short" icon="edit"></bds-button-icon>
                <bds-button-icon variant="secondary" size="short" icon="trash"></bds-button-icon>
              </bds-table-cell>
            </bds-table-row>
          );
        })}
      </bds-table-body>
    </bds-table>
  );
};

export const TableSorting = (props) => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  const el = document.getElementsByClassName('sb-story');
  if (el.length !== 0) {
    el[0].style.width = '800px';
  }

  const columns = JSON.stringify([
    { heading: 'ID', value: 'id' },
    { heading: t('colName'), value: 'name' },
    { heading: t('colFirstTicketDate'), value: 'data' },
    { heading: t('colProfession'), value: 'profissao' },
  ]);

  const options = JSON.stringify([
    { id: '1', name: 'Michael Scott', avatar: '', data: '15/03/2024', profissao: t('profDoctor') },
    { id: '2', name: 'Dwight Schrute', data: '25/06/2024', profissao: t('profEngineer') },
    { id: '3', name: 'Jim Halpert', avatar: '', data: '10/09/2024', profissao: t('profTeacher') },
    { id: '4', name: 'Pam Beesly', avatar: '', data: '05/11/2024', profissao: t('profLawyer') },
    { id: '5', name: 'Ryan Howard', avatar: '', data: '20/02/2024', profissao: t('profGraphicDesigner') },
    { id: '6', name: 'Andy Bernard', avatar: '', data: '08/07/2024', profissao: t('profAccountant') },
  ]);

  return (
    <bds-paper width="800px">
      <bds-data-table sorting="true" column={columns} options={options}></bds-data-table>
    </bds-paper>
  );
};

export const TableWithFilter = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  const DATA = [
    {
      id: 1,
      produto: t('prodPhone'),
      valor: '1500,00',
      disponibilidade: t('available'),
      available: true,
      marca: 'Samsung',
      modelo: 'Galaxy S20',
      cor: t('colorBlack'),
    },
    {
      id: 2,
      produto: t('prodLaptop'),
      valor: '4000,00',
      disponibilidade: t('unavailable'),
      available: false,
      marca: 'Apple',
      modelo: 'MacBook Pro',
      cor: t('colorSpaceGray'),
    },
    {
      id: 3,
      produto: t('prodCamera'),
      valor: '800,00',
      disponibilidade: t('available'),
      available: true,
      marca: 'Canon',
      modelo: 'EOS Rebel T7',
      cor: t('colorBlack'),
    },
  ];

  const heading = [
    t('colId'),
    t('colProducts'),
    t('colPrice'),
    t('colBrand'),
    t('colModel'),
    t('colColor'),
    t('colAvailability'),
  ];

  const [filterText, setFilterText] = useState('');

  useEffect(() => {
    const handleInputChange = (event) => {
      setFilterText(event.detail.value);
    };

    document.getElementById('input').addEventListener('bdsChange', handleInputChange);

    return () => {
      document.getElementById('input').removeEventListener('bdsChange', handleInputChange);
    };
  }, []);

  const filteredData = DATA.filter((row) =>
    Object.values(row).some(
      (value) => typeof value === 'string' && value.toLowerCase().includes(filterText.toLowerCase()),
    ),
  );

  return (
    <bds-paper>
      <bds-grid padding="1" direction="column" gap="2">
        <bds-input id="input" placeholder={t('filterPlaceholder')}></bds-input>
        <bds-table>
          <bds-table-header>
            <bds-table-row>
              {heading.map((item, index) => {
                return <bds-table-th key={index}>{item}</bds-table-th>;
              })}
            </bds-table-row>
          </bds-table-header>
          <bds-table-body>
            {filteredData.map((row, index) => {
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
                  <bds-table-cell>
                    <bds-typo variant="fs-14">{row.marca}</bds-typo>
                  </bds-table-cell>
                  <bds-table-cell>
                    <bds-typo variant="fs-14">{row.modelo}</bds-typo>
                  </bds-table-cell>
                  <bds-table-cell>
                    <bds-typo variant="fs-14">{row.cor}</bds-typo>
                  </bds-table-cell>
                  <bds-table-cell>
                    {row.available ? (
                      <bds-chip-tag color="success">{row.disponibilidade}</bds-chip-tag>
                    ) : (
                      <bds-chip-tag color="danger">{row.disponibilidade}</bds-chip-tag>
                    )}
                  </bds-table-cell>
                </bds-table-row>
              );
            })}
          </bds-table-body>
        </bds-table>
      </bds-grid>
    </bds-paper>
  );
};

export const TablePagination = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  const DATA = [
    { id: 1, produto: t('prodPhone'), valor: '1500,00', available: true, marca: 'Samsung', modelo: 'Galaxy S20', cor: t('colorBlack') },
    { id: 2, produto: t('prodLaptop'), valor: '4000,00', available: false, marca: 'Apple', modelo: 'MacBook Pro', cor: t('colorSpaceGray') },
    { id: 3, produto: t('prodCamera'), valor: '800,00', available: true, marca: 'Canon', modelo: 'EOS Rebel T7', cor: t('colorBlack') },
    { id: 4, produto: t('prodCamera'), valor: '800,00', available: true, marca: 'Canon', modelo: 'EOS Rebel T7', cor: t('colorBlack') },
    { id: 5, produto: t('prodLaptop'), valor: '4000,00', available: false, marca: 'Apple', modelo: 'MacBook Pro', cor: t('colorSpaceGray') },
    { id: 6, produto: t('prodCamera'), valor: '800,00', available: true, marca: 'Canon', modelo: 'EOS Rebel T7', cor: t('colorBlack') },
    { id: 7, produto: t('prodCamera'), valor: '800,00', available: true, marca: 'Canon', modelo: 'EOS Rebel T7', cor: t('colorBlack') },
    { id: 8, produto: t('prodSmartwatch'), valor: '600,00', available: true, marca: 'Xiaomi', modelo: 'Mi Band 6', cor: t('colorBlack') },
    { id: 9, produto: t('prodSmartTv'), valor: '2500,00', available: true, marca: 'LG', modelo: 'OLED C1', cor: t('colorBlack') },
    { id: 10, produto: t('prodHeadphones'), valor: '200,00', available: true, marca: 'Sony', modelo: 'WH-1000XM4', cor: t('colorBlack') },
  ];

  const heading = [
    t('colId'),
    t('colProducts'),
    t('colPrice'),
    t('colBrand'),
    t('colModel'),
    t('colColor'),
    t('colAvailability'),
  ];

  const itemsPerPage = 4;

  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    document.getElementById('pagination').addEventListener('bdsPaginationChange', handlePageChange);
  });

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, DATA.length);
  const currentItems = DATA.slice(startIndex, endIndex);

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage.detail);
  };

  return (
    <bds-paper>
      <bds-grid padding="1" direction="column" gap="2">
        <bds-table>
          <bds-table-header>
            <bds-table-row>
              {heading.map((item, index) => {
                return <bds-table-th key={index}>{item}</bds-table-th>;
              })}
            </bds-table-row>
          </bds-table-header>
          <bds-table-body>
            {currentItems.map((row, index) => {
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
                  <bds-table-cell>
                    <bds-typo variant="fs-14">{row.marca}</bds-typo>
                  </bds-table-cell>
                  <bds-table-cell>
                    <bds-typo variant="fs-14">{row.modelo}</bds-typo>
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
        <bds-grid xxs="12" justify-content="flex-end">
          <bds-pagination id="pagination" pages={Math.ceil(DATA.length / itemsPerPage)}></bds-pagination>
        </bds-grid>
      </bds-grid>
    </bds-paper>
  );
};

export const TableDense = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  const DATA = [
    { id: 1, produto: t('prodPhone'), valor: '1500,00', available: true, marca: 'Samsung', modelo: 'Galaxy S20', cor: t('colorBlack') },
    { id: 2, produto: t('prodLaptop'), valor: '4000,00', available: false, marca: 'Apple', modelo: 'MacBook Pro', cor: t('colorSpaceGray') },
    { id: 3, produto: t('prodCamera'), valor: '800,00', available: true, marca: 'Canon', modelo: 'EOS Rebel T7', cor: t('colorBlack') },
    { id: 4, produto: t('prodCamera'), valor: '800,00', available: true, marca: 'Canon', modelo: 'EOS Rebel T7', cor: t('colorBlack') },
    { id: 5, produto: t('prodLaptop'), valor: '4000,00', available: false, marca: 'Apple', modelo: 'MacBook Pro', cor: t('colorSpaceGray') },
    { id: 6, produto: t('prodCamera'), valor: '800,00', available: true, marca: 'Canon', modelo: 'EOS Rebel T7', cor: t('colorBlack') },
    { id: 7, produto: t('prodCamera'), valor: '800,00', available: true, marca: 'Canon', modelo: 'EOS Rebel T7', cor: t('colorBlack') },
  ];

  const heading = [
    t('colId'),
    t('colProducts'),
    t('colPrice'),
    t('colBrand'),
    t('colModel'),
    t('colColor'),
    t('colAvailability'),
  ];

  return (
    <bds-paper>
      <bds-grid padding="1" direction="column" gap="2">
        <bds-table dense-table="true">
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
                    <bds-typo variant="fs-14">{row.id}</bds-typo>
                  </bds-table-cell>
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
                    <bds-typo variant="fs-14">{row.modelo}</bds-typo>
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
    </bds-paper>
  );
};

export const TableScrollable = () => {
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
      anoLancamento: 2020,
      peso: '150g',
      memoriaRAM: '8GB',
    },
    {
      id: 2,
      produto: t('prodLaptop'),
      valor: '4000,00',
      available: false,
      marca: 'Apple',
      modelo: 'MacBook Pro',
      cor: t('colorSpaceGray'),
      anoLancamento: 2021,
      peso: '1.4kg',
      memoriaRAM: '16GB',
    },
    {
      id: 3,
      produto: t('prodCamera'),
      valor: '800,00',
      available: true,
      marca: 'Canon',
      modelo: 'EOS Rebel T7',
      cor: t('colorBlack'),
      anoLancamento: 2019,
      peso: '500g',
      memoriaRAM: '-',
    },
    {
      id: 4,
      produto: t('prodCamera'),
      valor: '800,00',
      available: true,
      marca: 'Canon',
      modelo: 'EOS Rebel T7',
      cor: t('colorBlack'),
      anoLancamento: 2020,
      peso: '500g',
      memoriaRAM: '-',
    },
  ];

  const heading = [
    t('colId'),
    t('colProducts'),
    t('colPrice'),
    t('colBrand'),
    t('colModel'),
    t('colColor'),
    t('colAvailability'),
    t('colReleaseYear'),
    t('colWeight'),
    t('colRam'),
  ];

  return (
    <bds-paper width="600px">
      <bds-grid xxs="12" padding="1" direction="column" gap="2">
        <bds-table scrollable="true">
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
                    <bds-typo variant="fs-14">{row.id}</bds-typo>
                  </bds-table-cell>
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
                    <bds-typo variant="fs-14">{row.modelo}</bds-typo>
                  </bds-table-cell>
                  <bds-table-cell>
                    <bds-typo variant="fs-14">{row.cor}</bds-typo>
                  </bds-table-cell>
                  <bds-table-cell>
                    <bds-typo variant="fs-14">{row.anoLancamento}</bds-typo>
                  </bds-table-cell>
                  <bds-table-cell>
                    <bds-typo variant="fs-14">{row.peso}</bds-typo>
                  </bds-table-cell>
                  <bds-table-cell>
                    <bds-typo variant="fs-14">{row.memoriaRAM}</bds-typo>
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
    </bds-paper>
  );
};

export const TableCollapse = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);

  const DATA = [
    { id: 1, produto: t('prodPhone'), valor: '1500,00', available: true, descricao: t('descPhone') },
    { id: 2, produto: t('prodLaptop'), valor: '4000,00', available: false, descricao: t('descLaptop') },
    { id: 3, produto: t('prodBooks'), valor: '60,00', available: true, descricao: t('descBooks') },
  ];

  const heading = [t('colId'), t('colProducts'), t('colPrice'), t('colAvailability')];

  return (
    <bds-grid xxs="12" direction="row" padding="3" flex-wrap="wrap" gap="2">
      <bds-grid xxs="12">
        <bds-table collapse={true}>
          <bds-table-header>
            <bds-table-row>
              {heading.map((item, index) => {
                return <bds-table-th key={index}>{item}</bds-table-th>;
              })}
            </bds-table-row>
          </bds-table-header>

          {DATA.map((row, index) => {
            return (
              <bds-table-body key={index}>
                <bds-table-row data-target={index}>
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
                    {row.available ? (
                      <bds-chip-tag color="success">{t('available')}</bds-chip-tag>
                    ) : (
                      <bds-chip-tag color="danger">{t('unavailable')}</bds-chip-tag>
                    )}
                  </bds-table-cell>
                </bds-table-row>

                <bds-table-row body-collapse={index}>
                  <bds-typo>{row.descricao}</bds-typo>
                </bds-table-row>
              </bds-table-body>
            );
          })}
        </bds-table>
      </bds-grid>
    </bds-grid>
  );
};

export const TableSelected = () => {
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

  const heading = [
    t('colId'),
    t('colProducts'),
    t('colPrice'),
    t('colBrand'),
    t('colModel'),
    t('colColor'),
    t('colAvailability'),
  ];

  const [selectedItems, setSelectedItems] = useState([]);
  const [selectAll, setSelectAll] = useState(false);

  const handleCheckboxChange = (id) => {
    setSelectedItems((prevSelectedItems) => {
      if (prevSelectedItems.includes(id)) {
        return prevSelectedItems.filter((item) => item !== id);
      } else {
        return [...prevSelectedItems, id];
      }
    });
  };

  const handleSelectAllChange = (event) => {
    const isChecked = event.detail.checked;
    setSelectAll(isChecked);

    if (isChecked) {
      setSelectedItems(DATA.map((row) => row.id));
    } else {
      setSelectedItems([]);
    }
  };

  return (
    <BdsGrid direction='column' gap='2'>
      <BdsGrid justifyContent='space-between'>
        <BdsTypo>
          {selectedItems.length === 0 ? t('none') : selectedItems.length === DATA.length ? t('all') : selectedItems.length}{' '}
          {t('selected')}
        </BdsTypo>
        <bds-button-group color="content">
          <bds-button>{t('selectAll')}</bds-button>
          <bds-button icon-left="share">{t('share')}</bds-button>
          <bds-button icon-left="edit">{t('edit')}</bds-button>
          <bds-button icon-left="trash">{t('delete')}</bds-button>
        </bds-button-group>
      </BdsGrid>
      <BdsTable>
        <BdsTableHeader>
          <BdsTableRow>
            <BdsTableTh>
              <BdsCheckbox
                checked={selectAll}
                onBdsChange={handleSelectAllChange}
              />
            </BdsTableTh>
            {heading.map((item, index) => (
              <BdsTableTh key={index}>{item}</BdsTableTh>
            ))}
          </BdsTableRow>
        </BdsTableHeader>

        <BdsTableBody>
          {DATA.map((row, index) => (
            <BdsTableRow key={index}>
              <BdsTableCell>
                <BdsCheckbox
                  checked={selectedItems.includes(row.id)}
                  onBdsChange={() => handleCheckboxChange(row.id)}
                />
              </BdsTableCell>
              <BdsTableCell>
                <BdsTypo variant="fs-14">{row.id}</BdsTypo>
              </BdsTableCell>
              <BdsTableCell>
                <BdsTypo variant="fs-14">{row.produto}</BdsTypo>
              </BdsTableCell>
              <BdsTableCell>
                <BdsTypo variant="fs-14">{row.valor}</BdsTypo>
              </BdsTableCell>
              <BdsTableCell>
                <BdsTypo variant="fs-14">{row.marca}</BdsTypo>
              </BdsTableCell>
              <BdsTableCell>
                <BdsTypo variant="fs-14">{row.modelo}</BdsTypo>
              </BdsTableCell>
              <BdsTableCell>
                <BdsTypo variant="fs-14">{row.cor}</BdsTypo>
              </BdsTableCell>
              <BdsTableCell>
                {row.available ? (
                  <BdsChipTag color="success">{t('available')}</BdsChipTag>
                ) : (
                  <BdsChipTag color="danger">{t('unavailable')}</BdsChipTag>
                )}
              </BdsTableCell>
            </BdsTableRow>
          ))}
        </BdsTableBody>
      </BdsTable>
    </BdsGrid>
  );
};