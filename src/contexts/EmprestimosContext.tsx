import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import * as emprestimoService from '@/services/emprestimoService';
import type { Emprestimo, EmprestimoInput } from '@/types';

const ERRO_AO_CARREGAR = 'Não foi possível carregar seus empréstimos.';

type EmprestimosContextData = {
  emprestimos: Emprestimo[];
  carregando: boolean;
  erro: string | null;
  recarregar: () => Promise<void>;
  buscarPorId: (id: string) => Emprestimo | undefined;
  criar: (dados: EmprestimoInput) => Promise<void>;
  editar: (id: string, dados: EmprestimoInput) => Promise<void>;
  alternarDevolvido: (id: string) => Promise<void>;
  excluir: (id: string) => Promise<void>;
};

const EmprestimosContext = createContext<EmprestimosContextData | null>(null);

type Props = {
  usuarioId: string;
  children: ReactNode;
};

/**
 * Guarda a lista de empréstimos do usuário logado em memória e expõe as operações do CRUD.
 * A persistência em si fica no emprestimoService (AsyncStorage).
 */
export function EmprestimosProvider({ usuarioId, children }: Props) {
  const [emprestimos, setEmprestimos] = useState<Emprestimo[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  // Carrega a lista assim que a área logada é aberta
  useEffect(() => {
    emprestimoService
      .listarEmprestimos(usuarioId)
      .then(setEmprestimos)
      .catch(() => setErro(ERRO_AO_CARREGAR))
      .finally(() => setCarregando(false));
  }, [usuarioId]);

  // Usado no "puxar para atualizar" e no botão "Tentar novamente"
  async function recarregar() {
    try {
      setEmprestimos(await emprestimoService.listarEmprestimos(usuarioId));
      setErro(null);
    } catch {
      setErro(ERRO_AO_CARREGAR);
    }
  }

  const substituir = (atualizado: Emprestimo) =>
    setEmprestimos((lista) => lista.map((e) => (e.id === atualizado.id ? atualizado : e)));

  function buscarPorId(id: string) {
    return emprestimos.find((e) => e.id === id);
  }

  async function criar(dados: EmprestimoInput) {
    const novo = await emprestimoService.criarEmprestimo(usuarioId, dados);
    setEmprestimos((lista) => [novo, ...lista]);
  }

  async function editar(id: string, dados: EmprestimoInput) {
    substituir(await emprestimoService.editarEmprestimo(usuarioId, id, dados));
  }

  async function alternarDevolvido(id: string) {
    const atual = buscarPorId(id);
    if (!atual) return;
    substituir(await emprestimoService.definirDevolvido(usuarioId, id, !atual.devolvido));
  }

  async function excluir(id: string) {
    await emprestimoService.excluirEmprestimo(usuarioId, id);
    setEmprestimos((lista) => lista.filter((e) => e.id !== id));
  }

  return (
    <EmprestimosContext.Provider
      value={{
        emprestimos,
        carregando,
        erro,
        recarregar,
        buscarPorId,
        criar,
        editar,
        alternarDevolvido,
        excluir,
      }}>
      {children}
    </EmprestimosContext.Provider>
  );
}

export function useEmprestimos(): EmprestimosContextData {
  const contexto = useContext(EmprestimosContext);
  if (!contexto) {
    throw new Error('useEmprestimos precisa ser usado dentro de <EmprestimosProvider>.');
  }
  return contexto;
}
