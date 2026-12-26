import React from 'react';
import { Redirect, Switch } from 'react-router-dom';

import Route from './Routes';

import SignIn from '../pages/SignIn';
import Menu from '../pages/Menu';
import Action from '../pages/Action';
import Ranking from '../pages/Ranking';
import RankingGeneral from '../pages/RankingGeneral';
import RegisterSaleNew from '../pages/RegisterSale/New';
import RegisterSaleUsed from '../pages/RegisterSale/Used';
import ListSale from '../pages/ADM/ListSales';
import ListRealtors from '../pages/ADM/ListRealtors';
import ListColab from '../pages/ADM/ListColab';
import ListBuilders from '../pages/ADM/ListBuilders';
import NewColab from '../pages/ADM/NewColab';
import DatailSale from '../components/DetailsSale';
import ReportSale from '../pages/ADM/ReportSale';
import { isFullAccessAdmin } from '../pages/ADM/ReportSale/utils';
import { useAuth } from '../context/AuthContext';
import NewBuilders from '../pages/ADM/NewBuilder';
import Perfil from '../pages/Perfil';
import RankingCapture from '../pages/RankingCapture';
import ForgotPassword from '../pages/ForgotPassword';
import ResetPassword from '../pages/ResetPassword';
import Balance from '../pages/Finances/Banlance';
import Accounts from '../pages/Finances/Accounts';
import Calculator from '../pages/Finances/Calculator';
import MenuFinances from '../pages/Finances/Menu';
import FutureReceipts from '../pages/Finances/FutureReceipts';
import AddAccount from '../pages/Finances/AddAccountPage';
import DetailsAccount from '../pages/Finances/DetailsAccount';
import DashboardFinances from '../pages/Finances/Dashboard';
import CashFlow from '../pages/Finances/CashFlow';
import DashboardVendas from '../pages/Dashboard/Vendas';
import DashboardPersona from '../pages/Dashboard/Persona';
import DashboardMenu from '../pages/Dashboard/Menu';
import DashboardSubsidiary from '../pages/Dashboard/Subsidiary';
import DashboardTime from '../pages/Dashboard/Time';
import ListSubsidiaries from '../pages/ADM/ListSubsidiaries';
import NewSubisidiaries from '../pages/ADM/NewSubsidiary';
import RankingCaptivators from '../pages/RankingCaptivators';
import ConfigMenu from '../pages/ADM/ConfigMenu';
import ListNeighbohood from '../pages/ADM/ListNeighbohood';
import NewNeighbohood from '../pages/ADM/NewNeighbohood';
import UpdateNeighbohood from '../pages/ADM/UpdateNeighbohood';
import ListOrigins from '../pages/ADM/ListOrigins';
import NewOrigins from '../pages/ADM/NewOrigin';
import ListProfession from '../pages/ADM/ListProfession';
import NewProfession from '../pages/ADM/NewProfession';
import UpdateProfession from '../pages/ADM/UpdateProfession';
import ListClients from '../pages/ADM/ListClients';
import NewClients from '../pages/ADM/NewClients';
import UpdateClients from '../pages/ADM/UpdateClients';
import { isFinanceEnabled } from '../config/features';
import { canRegisterSale } from '../config/permissions';

// Quem não tem o cargo volta ao menu, mesmo digitando o endereço.
const onlyFor = (
  allowed: (office: string) => boolean,
  Component: React.ComponentType,
): React.FC => () => {
  const { userAuth } = useAuth();

  if (!allowed(userAuth.office.name)) {
    return <Redirect to="/menu" />;
  }
  return <Component />;
};

const ReportSaleGuard = onlyFor(isFullAccessAdmin, ReportSale);
const ActionGuard = onlyFor(canRegisterSale, Action);
const RegisterSaleNewGuard = onlyFor(canRegisterSale, RegisterSaleNew);
const RegisterSaleUsedGuard = onlyFor(canRegisterSale, RegisterSaleUsed);
const ListClientsGuard = onlyFor(canRegisterSale, ListClients);
const NewClientsGuard = onlyFor(canRegisterSale, NewClients);
const UpdateClientsGuard = onlyFor(canRegisterSale, UpdateClients);
const NewBuildersGuard = onlyFor(canRegisterSale, NewBuilders);
const NewNeighbohoodGuard = onlyFor(canRegisterSale, NewNeighbohood);
const UpdateNeighbohoodGuard = onlyFor(canRegisterSale, UpdateNeighbohood);
const NewOriginsGuard = onlyFor(canRegisterSale, NewOrigins);
const NewProfessionGuard = onlyFor(canRegisterSale, NewProfession);
const UpdateProfessionGuard = onlyFor(canRegisterSale, UpdateProfession);

const Routes: React.FC = () => (
  <Switch>
    <Route path="/" exact component={SignIn} />
    <Route path="/actions" component={ActionGuard} isPrivate />
    <Route path="/menu" component={Menu} isPrivate />
    <Route path="/perfil" component={Perfil} isPrivate />
    <Route path="/ranking" component={Ranking} isPrivate />
    <Route path="/ranking-geral-vendas" component={RankingGeneral} isPrivate />
    <Route path="/ranking-captacao" component={RankingCapture} isPrivate />
    <Route
      path="/ranking-coordenadores"
      component={RankingCaptivators}
      isPrivate
    />
    <Route path="/vendas-novo" component={RegisterSaleNewGuard} isPrivate />
    <Route path="/vendas-usado" component={RegisterSaleUsedGuard} isPrivate />
    <Route path="/adm/lista-vendas" component={ListSale} isPrivate />
    <Route path="/adm/lista-corretores" component={ListRealtors} isPrivate />
    <Route path="/adm/lista-colaboradores" component={ListColab} isPrivate />
    <Route path="/adm/lista-construtoras" component={ListBuilders} isPrivate />
    <Route path="/adm/novo-colaborador" component={NewColab} isPrivate />
    <Route
      path="/adm/detalhes-colaborador/:id"
      component={NewColab}
      isPrivate
    />
    <Route path="/adm/detalhes-vendas/:id" component={DatailSale} isPrivate />
    <Route path="/adm/nova-construtora" component={NewBuildersGuard} isPrivate />
    <Route
      path="/adm/detalhes-construtora/:id"
      component={NewBuildersGuard}
      isPrivate
    />
    <Route path="/adm/nova-filial" component={NewSubisidiaries} isPrivate />
    <Route
      path="/adm/detalhes-filiais/:id"
      component={NewSubisidiaries}
      isPrivate
    />
    <Route path="/adm/relatorio-vendas" component={ReportSaleGuard} isPrivate />
    <Route path="/adm/lista-filiais" component={ListSubsidiaries} isPrivate />
    <Route path="/adm/config-menu" component={ConfigMenu} isPrivate />
    <Route path="/adm/lista-bairros" component={ListNeighbohood} isPrivate />
    <Route path="/adm/novo-bairro" component={NewNeighbohoodGuard} isPrivate />
    <Route path="/adm/bairros/:id" component={UpdateNeighbohoodGuard} isPrivate />

    <Route path="/adm/config/origens" component={ListOrigins} isPrivate />
    <Route path="/adm/config/nova-origem" component={NewOriginsGuard} isPrivate />
    <Route path="/adm/config/profissoes" component={ListProfession} isPrivate />
    <Route
      path="/adm/config/nova-profissao"
      component={NewProfessionGuard}
      isPrivate
    />
    <Route path="/adm/profissoes/:id" component={UpdateProfessionGuard} isPrivate />
    <Route path="/adm/config/clientes" component={ListClientsGuard} isPrivate />
    <Route path="/adm/config/novo-cliente" component={NewClientsGuard} isPrivate />
    <Route path="/adm/clientes/:id" component={UpdateClientsGuard} isPrivate />
    <Route path="/recuperar-senha" component={ForgotPassword} />
    <Route path="/password/reset/:id" component={ResetPassword} />

    {!isFinanceEnabled() && <Redirect from="/financeiro" to="/menu" />}
    <Route path="/financeiro/menu" component={MenuFinances} isPrivate />
    <Route
      path="/financeiro/dashboard"
      component={DashboardFinances}
      isPrivate
    />
    <Route path="/financeiro/futuro" component={FutureReceipts} isPrivate />
    <Route path="/financeiro/caixa" component={Balance} isPrivate />
    <Route path="/financeiro/fluxo-de-caixa" component={CashFlow} isPrivate />
    <Route path="/financeiro/contas" component={Accounts} isPrivate />
    <Route
      path="/financeiro/detalhes-conta/:id"
      component={DetailsAccount}
      isPrivate
    />
    <Route
      path="/financeiro/adicionanovaconta"
      component={AddAccount}
      isPrivate
    />
    <Route
      path="/financeiro/calculadora/:id"
      component={Calculator}
      isPrivate
    />

    <Route path="/dashboard/vendas" component={DashboardVendas} isPrivate />
    <Route path="/dashboard/persona" component={DashboardPersona} isPrivate />
    <Route path="/dashboard/filial" component={DashboardSubsidiary} isPrivate />
    <Route path="/dashboard/time" component={DashboardTime} isPrivate />
    <Route path="/dashboard/menu" component={DashboardMenu} isPrivate />
  </Switch>
);

export default Routes;
