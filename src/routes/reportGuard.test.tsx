import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter, Route } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';

import theme from '../styles/theme';

import Routes from '.';

let mockOffice = 'Gerente';

jest.mock('../context/AuthContext', () => ({
  useAuth: () => ({
    signed: true,
    userAuth: { id: '1', name: 'Maria', office: { name: mockOffice } },
  }),
}));
jest.mock('../pages/ADM/ReportSale', () => () => (
  <div>Página do relatório</div>
));

const open = (as: string) => {
  mockOffice = as;
  let pathname = '';
  const screen = render(
    <ThemeProvider theme={theme}>
      <MemoryRouter initialEntries={['/adm/relatorio-vendas']}>
        <Routes />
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
  return { screen, pathname: () => pathname };
};

describe('sales report route', () => {
  it.each(['Gerente', 'Presidente'])('opens for %s', as => {
    const { screen, pathname } = open(as);

    screen.getByText('Página do relatório');
    expect(pathname()).toBe('/adm/relatorio-vendas');
  });

  it.each(['Administrador', 'Diretor', 'Coordenador', 'Corretor'])(
    'sends %s back to the menu',
    as => {
      const { screen, pathname } = open(as);

      expect(screen.queryByText('Página do relatório')).toBeNull();
      expect(pathname()).toBe('/menu');
    },
  );
});
