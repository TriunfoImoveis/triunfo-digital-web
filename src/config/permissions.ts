// Quem cadastra e altera vendas: Administrador, Gerente e Presidente.
const SALE_REGISTER_OFFICES = ['Administrador', 'Gerente', 'Presidente'];

export const canRegisterSale = (office: string): boolean =>
  SALE_REGISTER_OFFICES.includes(office);
