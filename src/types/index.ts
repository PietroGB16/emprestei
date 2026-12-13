import type Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';

/** Nome de um ícone do Ionicons (ex.: "camera-outline") */
export type NomeIcone = ComponentProps<typeof Ionicons>['name'];

export interface Usuario {
  id: string;
  nome: string;
  email: string;
}

export interface Emprestimo {
  id: string;
  /** O que foi emprestado (ex.: "Livro de Cálculo") */
  item: string;
  /** Para quem foi emprestado */
  pessoa: string;
  /** Data do empréstimo no formato AAAA-MM-DD */
  dataEmprestimo: string;
  observacoes: string;
  /** Caminho da foto salva na pasta do app, ou null se não houver foto */
  fotoUri: string | null;
  devolvido: boolean;
  /** Data da devolução no formato AAAA-MM-DD, ou null se ainda está pendente */
  dataDevolucao: string | null;
  criadoEm: string;
  atualizadoEm: string;
}

/** Campos que o usuário preenche no formulário de empréstimo */
export type EmprestimoInput = Pick<
  Emprestimo,
  'item' | 'pessoa' | 'dataEmprestimo' | 'observacoes' | 'fotoUri'
>;
