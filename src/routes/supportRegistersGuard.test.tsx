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
    userAuth: {
      id: '1',
      name: 'Maria',
      avatar_url: null,
      office: { name: mockOffice },
    },
  }),
}));
jest.mock('../pages/ADM/NewBuilder', () => () => <div>Nova construtora</div>);
jest.mock('../pages/ADM/NewNeighbohood', () => () => <div>Novo bairro</div>);
jest.mock('../pages/ADM/UpdateNeighbohood', () => () => <div>Editar bairro</div>);
jest.mock('../pages/ADM/NewOrigin', () => () => <div>Nova origem</div>);
jest.mock('../pages/ADM/NewProfession', () => () => <div>Nova profissão</div>);
jest.mock('../pages/ADM/UpdateProfession', () => () => <div>Editar profissão</div>);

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
  ['/adm/nova-construtora', 'Nova construtora'],
  ['/adm/detalhes-construtora/1', 'Nova construtora'],
  ['/adm/novo-bairro', 'Novo bairro'],
  ['/adm/bairros/1', 'Editar bairro'],
  ['/adm/config/nova-origem', 'Nova origem'],
  ['/adm/config/nova-profissao', 'Nova profissão'],
  ['/adm/profissoes/1', 'Editar profissão'],
];

describe.each(PAGES)('support register page %s', (path, text) => {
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
