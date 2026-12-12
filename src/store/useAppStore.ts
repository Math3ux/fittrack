import { create } from 'zustand';

type TipoNotificacao = 'success' | 'error' | 'warning' | 'info';

interface NotificacaoState {
  aberta: boolean;
  mensagem: string;
  tipo: TipoNotificacao;
}

interface AppState {
  token: string | null;
  usuario: string | null;
  notificacao: NotificacaoState;
  setSessao: (token: string, usuario: string) => void;
  limparSessao: () => void;
  mostrarNotificacao: (mensagem: string, tipo?: TipoNotificacao) => void;
  fecharNotificacao: () => void;
}

const TOKEN_KEY = 'fittrack_jwt_token';
const USER_KEY = 'fittrack_usuario';

export const useAppStore = create<AppState>((set) => ({
  token: localStorage.getItem(TOKEN_KEY),
  usuario: localStorage.getItem(USER_KEY),
  notificacao: {
    aberta: false,
    mensagem: '',
    tipo: 'info',
  },

  setSessao: (token, usuario) => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, usuario);
    set({ token, usuario });
  },

  limparSessao: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    set({ token: null, usuario: null });
  },

  mostrarNotificacao: (mensagem, tipo = 'info') =>
    set({
      notificacao: {
        aberta: true,
        mensagem,
        tipo,
      },
    }),

  fecharNotificacao: () =>
    set((state) => ({
      notificacao: {
        ...state.notificacao,
        aberta: false,
      },
    })),
}));