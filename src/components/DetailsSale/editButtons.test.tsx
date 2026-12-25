import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';

import theme from '../../styles/theme';
import Subsidiary from './Subsidiary';
import Builder from './Builder';
import StatusSale from './StatusSale';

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

const screens: Array<[string, () => React.ReactElement]> = [
  [
    'Subsidiary',
    () => <Subsidiary subsbisiary={{ id: '1', name: 'Filial' }} />,
  ],
  [
    'Builder',
    () => <Builder status="NAO_VALIDADO" builder={{} as any} uf="PE" />,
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
