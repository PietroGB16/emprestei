import AsyncStorage from '@react-native-async-storage/async-storage';

import type { Emprestimo, EmprestimoInput } from '@/types';
import { hojeISO } from '@/utils/datas';

import { excluirFoto, salvarFotoPermanente } from './fotoService';

// Cada usuário tem a sua lista, salva como JSON no AsyncStorage
const chave = (usuarioId: string) => `@emprestei:emprestimos:${usuarioId}`;

const gerarId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

async function salvarLista(usuarioId: string, lista: Emprestimo[]): Promise<void> {
  await AsyncStorage.setItem(chave(usuarioId), JSON.stringify(lista));
}

function encontrar(lista: Emprestimo[], id: string): Emprestimo {
  const emprestimo = lista.find((e) => e.id === id);
  if (!emprestimo) throw new Error('Empréstimo não encontrado.');
  return emprestimo;
}

function camposDeTexto(dados: EmprestimoInput) {
  return {
    item: dados.item.trim(),
    pessoa: dados.pessoa.trim(),
    dataEmprestimo: dados.dataEmprestimo,
    observacoes: dados.observacoes.trim(),
  };
}

// READ
export async function listarEmprestimos(usuarioId: string): Promise<Emprestimo[]> {
  const json = await AsyncStorage.getItem(chave(usuarioId));
  return json ? (JSON.parse(json) as Emprestimo[]) : [];
}

// CREATE
export async function criarEmprestimo(
  usuarioId: string,
  dados: EmprestimoInput,
): Promise<Emprestimo> {
  const agora = new Date().toISOString();
  const novo: Emprestimo = {
    ...camposDeTexto(dados),
    id: gerarId(),
    fotoUri: dados.fotoUri ? await salvarFotoPermanente(dados.fotoUri) : null,
    devolvido: false,
    dataDevolucao: null,
    criadoEm: agora,
    atualizadoEm: agora,
  };

  const lista = await listarEmprestimos(usuarioId);
  await salvarLista(usuarioId, [novo, ...lista]);
  return novo;
}

// UPDATE (dados do formulário)
export async function editarEmprestimo(
  usuarioId: string,
  id: string,
  dados: EmprestimoInput,
): Promise<Emprestimo> {
  const lista = await listarEmprestimos(usuarioId);
  const atual = encontrar(lista, id);
  const trocouFoto = dados.fotoUri !== atual.fotoUri;

  const atualizado: Emprestimo = {
    ...atual,
    ...camposDeTexto(dados),
    fotoUri: trocouFoto && dados.fotoUri ? await salvarFotoPermanente(dados.fotoUri) : dados.fotoUri,
    atualizadoEm: new Date().toISOString(),
  };

  await salvarLista(usuarioId, lista.map((e) => (e.id === id ? atualizado : e)));
  if (trocouFoto) excluirFoto(atual.fotoUri);
  return atualizado;
}

// UPDATE (status pendente/devolvido)
export async function definirDevolvido(
  usuarioId: string,
  id: string,
  devolvido: boolean,
): Promise<Emprestimo> {
  const lista = await listarEmprestimos(usuarioId);
  const atualizado: Emprestimo = {
    ...encontrar(lista, id),
    devolvido,
    dataDevolucao: devolvido ? hojeISO() : null,
    atualizadoEm: new Date().toISOString(),
  };

  await salvarLista(usuarioId, lista.map((e) => (e.id === id ? atualizado : e)));
  return atualizado;
}

// DELETE
export async function excluirEmprestimo(usuarioId: string, id: string): Promise<void> {
  const lista = await listarEmprestimos(usuarioId);
  const removido = encontrar(lista, id);

  await salvarLista(usuarioId, lista.filter((e) => e.id !== id));
  excluirFoto(removido.fotoUri);
}
