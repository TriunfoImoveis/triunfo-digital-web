import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';

import theme from '../../styles/theme';
import ListBuilders from './ListBuilders';
import ListNeighbohood from './ListNeighbohood';
import ListOrigins from './ListOrigins';
import ListProfession from './ListProfession';

let mockOffice = 'Gerente';

jest.mock('../../context/AuthContext', () => ({
  useAuth: () => ({
    userAuth: { id: '1', name: 'Maria', office: { name: mockOffice } },
  }),
}));
jest.mock('../Layouts/Adm', () => ({ children }: any) => <div>{children}</div>);
jest.mock('../../services/api', () => ({
  __esModule: true,
  default: {
    get: jest.fn(async (url: string) => {
      if (url === '/builder') {
        return {
          data: [{ id: 'b1', name: 'Construtora X', phone: '81999999999', city: 'Recife' }],
        };
      }
      if (url === '/professions') {
        return { data: [{ id: 'p1', name: 'Engenheiro' }] };
      }
      return { data: [] };
    }),
  },
}));
jest.mock('../../hooks/useFetchFinances', () => ({
  useFetchFinances: ({ url }: { url: string }) => ({
    data:
      url === '/neighborhood'
        ? [{ id: 'n1', name: 'Boa Viagem', city: 'Recife', uf: 'PE', active: true }]
        : [
            {
              id: 'o1',
              name: 'Indicação',
              active: true,
              isOriginClient: true,
              isOriginChannel: false,
            },
          ],
  }),
}));

const SCREENS: [string, React.FC, string, string, string][] = [
  ['construtoras', ListBuilders, 'Construtora X', 'Nova Construtora', 'Editar'],
  ['bairros', ListNeighbohood, 'Boa Viagem', 'Novo Bairro', 'Editar'],
  ['origens', ListOrigins, 'Indicação', 'Nova Origem', 'Editar'],
  ['profissões', ListProfession, 'Engenheiro', 'Nova Profissao', 'Editar'],
];

const open = (Screen: React.FC, as: string) => {
  mockOffice = as;
  return render(
    <ThemeProvider theme={theme}>
      <MemoryRouter>
        <Screen />
      </MemoryRouter>
    </ThemeProvider>,
  );
};

describe.each(SCREENS)('lista de %s', (_, Screen, row, create, edit) => {
  it.each(['Administrador', 'Gerente', 'Presidente'])(
    'mostra cadastrar e editar para %s',
    async as => {
      const screen = open(Screen, as);

      await screen.findByText(row);
      screen.getByText(create);
      screen.getByText(edit);
    },
  );

  it.each(['Diretor', 'Coordenador', 'Corretor'])(
    'mostra só a consulta para %s',
    async as => {
      const screen = open(Screen, as);

      await screen.findByText(row);
      expect(screen.queryByText(create)).toBeNull();
      expect(screen.queryByText(edit)).toBeNull();
    },
  );
});
