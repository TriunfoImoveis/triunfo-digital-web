// Telas do financeiro (contas, fluxo de caixa, comissões e dados bancários):
// sem uso hoje. Para voltar, definir REACT_APP_FINANCE_ENABLED=true no build.
// As parcelas na tela da venda não dependem desta chave.
// Telas de dashboard: desligadas até haver regra por cargo no servidor.
// Para voltar, definir REACT_APP_DASHBOARD_ENABLED=true no build.
export const isDashboardEnabled = (): boolean =>
  process.env.REACT_APP_DASHBOARD_ENABLED === 'true';

export const isFinanceEnabled = (): boolean =>
  process.env.REACT_APP_FINANCE_ENABLED === 'true';
