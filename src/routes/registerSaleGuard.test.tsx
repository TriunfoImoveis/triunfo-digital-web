import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter, Route } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';

import theme from '../styles/theme';
import Menu from '../pages/Menu';
import Routes from '.';

let mockOffice = 'Gerente';

jest.mock('../context/AuthContext', () => ({
  useAuth: () => ({
    signed: true,
    userAuth: {
      id: '1',
      name: 'Maria',
      avatar_url: null,
      office: { name: mockOffice },
    },
  }),
}));
jest.mock('../pages/Action', () => () => <div>Tela de ações</div>);
jest.mock('../pages/RegisterSale/New', () => () => <div>Venda de novo</div>);
jest.mock('../pages/ADM/ListClients', () => () => <div>Lista de clientes</div>);
jest.mock('../pages/ADM/NewClients', () => () => <div>Novo cliente</div>);
jest.mock('../pages/ADM/UpdateClients', () => () => <div>Editar cliente</div>);
jest.mock('../pages/RegisterSale/Used', () => () => <div>Venda de usado</div>);

const open = (as: string, path: string) => {
  mockOffice = as;
  let pathname = '';
  const screen = render(
    <ThemeProvider theme={theme}>
      <MemoryRouter initialEntries={[path]}>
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

const PAGES = [
  ['/actions', 'Tela de ações'],
  ['/vendas-novo', 'Venda de novo'],
  ['/vendas-usado', 'Venda de usado'],
  ['/adm/config/clientes', 'Lista de clientes'],
  ['/adm/config/novo-cliente', 'Novo cliente'],
  ['/adm/clientes/1', 'Editar cliente'],
];

describe.each(PAGES)('register sale page %s', (path, text) => {
  it.each(['Administrador', 'Gerente', 'Presidente'])('opens for %s', as => {
    const { screen, pathname } = open(as, path);

    screen.getByText(text);
    expect(pathname()).toBe(path);
  });

  it.each(['Diretor', 'Coordenador', 'Corretor'])(
    'sends %s back to the menu',
    as => {
      const { screen, pathname } = open(as, path);

      expect(screen.queryByText(text)).toBeNull();
      expect(pathname()).toBe('/menu');
    },
  );
});

describe('register sale option in the menu', () => {
  const menuAs = (as: string) => {
    mockOffice = as;
    return render(
      <ThemeProvider theme={theme}>
        <MemoryRouter>
          <Menu />
        </MemoryRouter>
      </ThemeProvider>,
    );
  };

  it.each(['Administrador', 'Gerente', 'Presidente'])('shows it to %s', as => {
    menuAs(as).getByText('Cadastar Vendas');
  });

  it.each(['Diretor', 'Coordenador', 'Corretor'])('hides it from %s', as => {
    const screen = menuAs(as);

    screen.getByText('Perfil');
    expect(screen.queryByText('Cadastar Vendas')).toBeNull();
  });
});
