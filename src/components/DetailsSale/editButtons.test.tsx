import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';

import theme from '../../styles/theme';
import Subsidiary from './Subsidiary';
import Builder from './Builder';
import StatusSale from './StatusSale';
import Realtors from './Realtors';
import ClientBuyer from './ClientBuyer';
import ClientSeller from './ClientSeller';
import ClientBuyerPJ from './ClientBuyerPJ';
import ClientSellerPJ from './ClientSellerPJ';
import Property from './Property';
import Finances from './Finances';
import Installments from './Installments';
import Header from '../Header';

let mockOffice = 'Gerente';

jest.mock('../../context/AuthContext', () => ({
  useAuth: () => ({
    userAuth: { id: '1', name: 'Maria', office: { name: mockOffice } },
  }),
}));
jest.mock('../../services/api', () => ({
  __esModule: true,
  default: { get: jest.fn(async () => ({ data: [] })) },
}));

const SALE = {
  id: '1',
  status: 'NAO_VALIDADO',
  sale_type: 'NOVO',
  payment_signal: false,
  value_signal: 'R$ 1,00',
  pay_date_signal: '01/01/2026',
  realty_ammount: 'R$ 100,00',
  sale_date: '01/01/2026',
  percentage_sale: '5',
  commission: 'R$ 5,00',
};

const screens: Array<[string, () => React.ReactElement]> = [
  [
    'Subsidiary',
    () => <Subsidiary subsbisiary={{ id: '1', name: 'Filial' }} />,
  ],
  [
    'Builder',
    () => <Builder status="NAO_VALIDADO" builder={{} as any} uf="PE" />,
  ],
  [
    'Realtors',
    () => (
      <Realtors
        status="NAO_VALIDADO"
        saleType="NOVO"
        sallers={[]}
        directors={[]}
      />
    ),
  ],
  [
    'ClientBuyer',
    () => <ClientBuyer status="NAO_VALIDADO" clientBuyer={{} as any} />,
  ],
  [
    'ClientSeller',
    () => <ClientSeller status="NAO_VALIDADO" clientSeller={{} as any} />,
  ],
  [
    'ClientBuyerPJ',
    () => (
      <ClientBuyerPJ
        {...({ status: 'NAO_VALIDADO', clientbuyer: {} } as any)}
      />
    ),
  ],
  [
    'ClientSellerPJ',
    () => <ClientSellerPJ status="NAO_VALIDADO" clientSeller={{} as any} />,
  ],
  [
    'Property',
    () => (
      <Property
        {...({ status: 'NAO_VALIDADO', propertyType: {}, realty: {} } as any)}
      />
    ),
  ],
  [
    'Finances',
    () => (
      <Finances
        status="NAO_VALIDADO"
        sale={SALE as any}
        installments={[]}
        installmentPay={[]}
        paymentType={{ id: '1', name: 'A vista' } as any}
      />
    ),
  ],
  ['StatusSale', () => <StatusSale statusSale="NAO_VALIDADO" />],
];

const show = (as: string, element: React.ReactElement) => {
  mockOffice = as;
  return render(
    <ThemeProvider theme={theme}>
      <MemoryRouter>{element}</MemoryRouter>
    </ThemeProvider>,
  );
};

describe.each(screens)('%s edit button', (_, element) => {
  it.each(['Administrador', 'Gerente', 'Presidente'])('is shown to %s', as => {
    show(as, element()).getByText('editar');
  });

  it.each(['Diretor', 'Coordenador', 'Corretor'])('is hidden from %s', as => {
    expect(show(as, element()).queryByText('editar')).toBeNull();
  });
});

describe('Finances buttons', () => {
  const finances = () => (
    <Finances
      status="NAO_VALIDADO"
      sale={SALE as any}
      installments={[]}
      installmentPay={[]}
      paymentType={{ id: '1', name: 'A vista' } as any}
    />
  );

  it.each(['Administrador', 'Gerente', 'Presidente'])(
    'shows the buttons that change the sale to %s',
    as => {
      const screen = show(as, finances());

      screen.getByText('Editar Parcelas');
      screen.getByText('Caiu');
      screen.getByText('Validar Venda');
      // O check que valida o sinal (Ato) não tem texto.
      expect(screen.container.querySelector('button.valid')).not.toBeNull();
    },
  );

  it.each(['Diretor', 'Coordenador', 'Corretor'])(
    'hides the buttons that change the sale from %s',
    as => {
      const screen = show(as, finances());

      expect(screen.queryByText('Editar Parcelas')).toBeNull();
      expect(screen.queryByText('Caiu')).toBeNull();
      expect(screen.queryByText('Validar Venda')).toBeNull();
      expect(screen.container.querySelector('button.valid')).toBeNull();
    },
  );
});

describe('Installments block', () => {
  const paid: any = {
    id: 'p1',
    installment_number: 1,
    value: 100,
    valueFormatted: 'R$ 100,00',
    due_date: '01/01/2026',
    status: 'VENCIDO',
  };
  const installments = () => (
    <Installments
      installments={[paid]}
      installmentPay={[]}
      handleSetDataMadalValidInstallmet={() => undefined}
      paymentSignal
      comission="100"
    />
  );

  it.each(['Gerente', 'Presidente', 'Administrador'])('is shown to %s', as => {
    show(as, installments()).getByText('Parcelas Vencidas');
  });

  it.each(['Diretor', 'Coordenador', 'Corretor'])('is hidden from %s', as => {
    expect(
      show(as, installments()).queryByText('Parcelas Vencidas'),
    ).toBeNull();
  });
});

describe('Vendas link of the header', () => {
  it.each(['Administrador', 'Gerente', 'Presidente'])('is shown to %s', as => {
    show(as, <Header />).getByText('Vendas');
  });

  it.each(['Diretor', 'Coordenador', 'Corretor'])('is hidden from %s', as => {
    expect(show(as, <Header />).queryByText('Vendas')).toBeNull();
  });
});
