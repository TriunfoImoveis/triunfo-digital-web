import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
});

let sessionExpiredHandler: () => void = () => undefined;

export const onSessionExpired = (handler: () => void): void => {
  sessionExpiredHandler = handler;
};

// Registrado aqui, e não num efeito: o axios fixa os interceptors quando a
// requisição sai, e as primeiras saem antes dos efeitos do AuthProvider.
api.interceptors.response.use(undefined, error => {
  const sent = error.config?.headers?.authorization;

  // Só a sessão atual: login recusado não leva token, e a resposta atrasada de
  // uma sessão anterior não derruba a nova.
  if (
    error.response?.status === 401 &&
    sent &&
    sent === api.defaults.headers.authorization
  ) {
    sessionExpiredHandler();
  }

  return Promise.reject(error);
});

export default api;
