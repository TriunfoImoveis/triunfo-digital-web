import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter, Route } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';

import theme from '../styles/theme';
import Menu from '../pages/Menu';
import Header from '../components/Header';
import MenuFinances from '../pages/Finances/Menu';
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
jest.mock('../pages/Dashboard/Vendas', () => () => <div>Dashboard de vendas</div>);
jest.mock('../pages/Dashboard/Persona', () => () => <div>Dashboard persona</div>);
jest.mock('../pages/Dashboard/Subsidiary', () => () => <div>Dashboard filial</div>);
jest.mock('../pages/Dashboard/Time', () => () => <div>Dashboard time</div>);
jest.mock('../pages/Dashboard/Menu', () => () => <div>Menu de dashboards</div>);
jest.mock('../pages/Finances/Dashboard', () => () => <div>Dashboard financeiro</div>);
jest.mock('../pages/Finances/Banlance', () => () => <div>Caixa</div>);

const OFFICES = ['Administrador', 'Gerente', 'Presidente', 'Diretor', 'Coordenador', 'Corretor'];
const PAGES = [
  ['/dashboard/vendas', 'Dashboard de vendas'],
  ['/dashboard/persona', 'Dashboard persona'],
  ['/dashboard/filial', 'Dashboard filial'],
  ['/dashboard/time', 'Dashboard time'],
  ['/dashboard/menu', 'Menu de dashboards'],
];

afterEach(() => {
  delete process.env.REACT_APP_DASHBOARD_ENABLED;
  delete process.env.REACT_APP_FINANCE_ENABLED;
});

const openRoute = (as: string, path: string) => {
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

describe.each(PAGES)('dashboard page %s', (path, text) => {
  it.each(OFFICES)('sends %s to the menu while it is off', as => {
    const { screen, pathname } = openRoute(as, path);

    expect(screen.queryByText(text)).toBeNull();
    expect(pathname()).toBe('/menu');
  });

  it.each(OFFICES)('opens for %s when it is on', as => {
    process.env.REACT_APP_DASHBOARD_ENABLED = 'true';
    const { screen, pathname } = openRoute(as, path);

    screen.getByText(text);
    expect(pathname()).toBe(path);
  });
});

const inRouter = (element: React.ReactElement) =>
  render(
    <ThemeProvider theme={theme}>
      <MemoryRouter>{element}</MemoryRouter>
    </ThemeProvider>,
  );

describe('dashboard option in the menu', () => {
  it.each(OFFICES)('is hidden from %s while it is off', as => {
    mockOffice = as;
    const screen = inRouter(<Menu />);

    screen.getByText('Perfil');
    expect(screen.queryByText('Dashboard')).toBeNull();
  });

  // O Administrador não tem essa opção no menu, com a chave ligada ou não.
  it.each(OFFICES.filter(office => office !== 'Administrador'))('shows to %s when it is on', as => {
    process.env.REACT_APP_DASHBOARD_ENABLED = 'true';
    mockOffice = as;

    inRouter(<Menu />).getByText('Dashboard');
  });
});

describe('dashboard link in the header', () => {
  it('is hidden while it is off', () => {
    mockOffice = 'Gerente';

    expect(inRouter(<Header />).queryByText('Dashboard')).toBeNull();
  });

  it('shows when it is on', () => {
    process.env.REACT_APP_DASHBOARD_ENABLED = 'true';
    mockOffice = 'Gerente';

    inRouter(<Header />).getByText('Dashboard');
  });
});

describe('dashboard of the finances', () => {
  beforeEach(() => {
    process.env.REACT_APP_FINANCE_ENABLED = 'true';
  });

  it('sends to the finances menu while the dashboards are off', () => {
    const { screen, pathname } = openRoute('Gerente', '/financeiro/dashboard');

    expect(screen.queryByText('Dashboard financeiro')).toBeNull();
    expect(pathname()).toBe('/financeiro/menu');
  });

  it('opens when the dashboards are on', () => {
    process.env.REACT_APP_DASHBOARD_ENABLED = 'true';
    const { screen, pathname } = openRoute('Gerente', '/financeiro/dashboard');

    screen.getByText('Dashboard financeiro');
    expect(pathname()).toBe('/financeiro/dashboard');
  });

  it('does not touch the other finances pages while the dashboards are off', () => {
    const { screen, pathname } = openRoute('Gerente', '/financeiro/caixa');

    screen.getByText('Caixa');
    expect(pathname()).toBe('/financeiro/caixa');
  });

  it('hides the dashboard option of the finances menu while they are off', () => {
    mockOffice = 'Gerente';

    expect(inRouter(<MenuFinances />).queryByText('Dashboard')).toBeNull();
  });

  it('shows the dashboard option of the finances menu when they are on', () => {
    process.env.REACT_APP_DASHBOARD_ENABLED = 'true';
    mockOffice = 'Gerente';

    inRouter(<MenuFinances />).getByText('Dashboard');
  });
});
