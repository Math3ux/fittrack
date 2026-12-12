import axios from 'axios';
import { useAppStore } from '../store/useAppStore';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 5000,
});

api.interceptors.request.use(
  (config) => {
    const token = useAppStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const isLoginRequest = error.config?.url?.includes('/auth/login');

    if (status === 401 && !isLoginRequest) {
      const { limparSessao, mostrarNotificacao } = useAppStore.getState();
      limparSessao();
      mostrarNotificacao('Sessão expirada ou encerrada. Faça login novamente.', 'warning');
    }

    return Promise.reject(error);
  }
);