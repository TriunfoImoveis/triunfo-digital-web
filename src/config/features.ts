// Telas do financeiro (contas, fluxo de caixa, comissões e dados bancários):
// sem uso hoje. Para voltar, definir REACT_APP_FINANCE_ENABLED=true no build.
// As parcelas na tela da venda não dependem desta chave.
export const isFinanceEnabled = (): boolean =>
  process.env.REACT_APP_FINANCE_ENABLED === 'true';
