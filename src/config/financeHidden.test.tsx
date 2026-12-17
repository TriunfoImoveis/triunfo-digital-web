import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter, Route } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';

import theme from '../styles/theme';
import Menu from '../pages/Menu';
import Installments from '../components/DetailsSale/Installments';
import Routes from '../routes';

jest.mock('../context/AuthContext', () => ({
  useAuth: () => ({
    userAuth: {
      id: '1',
      name: 'Maria',
      avatar_url: null,
      office: { name: 'Gerente' },
      bank_data: [],
    },
  }),
}));

const paid: any = {
  id: 'p1',
  installment_number: 1,
  value: 100,
  valueFormatted: 'R$ 100,00',
  due_date: '01/01/2026',
  status: 'PAGO',
  pay_date: '01/01/2026',
};

const renderAt = (element: React.ReactElement, path = '/') => {
  let pathname = '';
  const screen = render(
    <ThemeProvider theme={theme}>
      <MemoryRouter initialEntries={[path]}>
        {element}
        <Route
          path="*"
          render={({ location }) => {
            pathname = location.pathname;
            return null;
          }}
        />
      </MemoryRouter>
    </ThemeProvider>,
  );
  return { ...screen, pathname: () => pathname };
};

const installments = (
  <Installments
    installments={[paid]}
    installmentPay={[paid]}
    handleSetDataMadalValidInstallmet={() => undefined}
    paymentSignal
    comission="100"
  />
);

afterEach(() => delete process.env.REACT_APP_FINANCE_ENABLED);

describe('with the finance screens turned off', () => {
  it('leaves finance out of the menu', () => {
    const screen = renderAt(<Menu />);

    screen.getByText('Perfil');
    expect(screen.queryByText('Financeiro')).toBeNull();
  });

  it('does not offer the calculator on a paid installment', () => {
    const screen = renderAt(installments);

    screen.getByText('Parcelas Pagas');
    expect(screen.container.querySelector('button.valid')).toBeNull();
  });

  it.each(['/financeiro/menu', '/financeiro/calculadora/p1'])(
    'sends %s back to the menu',
    path => {
      const screen = renderAt(<Routes />, path);

      expect(screen.pathname()).toBe('/menu');
    },
  );
});

describe('with REACT_APP_FINANCE_ENABLED=true', () => {
  beforeEach(() => {
    process.env.REACT_APP_FINANCE_ENABLED = 'true';
  });

  it('shows finance in the menu again', () => {
    renderAt(<Menu />).getByText('Financeiro');
  });

  it('offers the calculator again', () => {
    const screen = renderAt(installments);

    expect(screen.container.querySelector('button.valid')).not.toBeNull();
  });

  it('opens the finance menu again', () => {
    const screen = renderAt(<Routes />, '/financeiro/menu');

    expect(screen.pathname()).toBe('/financeiro/menu');
  });
});
