import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import * as authService from '@/services/authService';
import type { Usuario } from '@/types';

type AuthContextData = {
  usuario: Usuario | null;
  /** true enquanto a sessão salva é restaurada, logo ao abrir o app */
  carregando: boolean;
  entrar: (email: string, senha: string) => Promise<void>;
  sair: () => Promise<void>;
};

const AuthContext = createContext<AuthContextData | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [carregando, setCarregando] = useState(true);

  // Ao abrir o app, restaura a sessão salva no AsyncStorage (se existir)
  useEffect(() => {
    authService
      .carregarSessao()
      .then(setUsuario)
      .catch(() => setUsuario(null))
      .finally(() => setCarregando(false));
  }, []);

  async function entrar(email: string, senha: string) {
    const autenticado = await authService.autenticar(email, senha);
    await authService.salvarSessao(autenticado);
    setUsuario(autenticado);
  }

  async function sair() {
    await authService.limparSessao();
    setUsuario(null);
  }

  return (
    <AuthContext.Provider value={{ usuario, carregando, entrar, sair }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextData {
  const contexto = useContext(AuthContext);
  if (!contexto) {
    throw new Error('useAuth precisa ser usado dentro de <AuthProvider>.');
  }
  return contexto;
}
