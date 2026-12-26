import { useAuth } from '../context/AuthContext';
import { canRegisterSale } from '../config/permissions';

// Quem pode cadastrar e editar vendas, parcelas e clientes.
export const useCanRegisterSale = (): boolean => {
  const { userAuth } = useAuth();

  return canRegisterSale(userAuth.office.name);
};
