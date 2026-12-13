import AsyncStorage from '@react-native-async-storage/async-storage';

import type { Usuario } from '@/types';

const CHAVE_SESSAO = '@emprestei:sessao';

/**
 * Usuário de demonstração (credenciais no README).
 * Em um app de produção a validação seria feita por uma API ou BaaS;
 * aqui ela é simulada localmente, com um pequeno atraso de "rede".
 */
const USUARIOS_DEMO = [
  { id: '1', nome: 'Usuário Teste', email: 'teste@emprestei.com', senha: '123456' },
];

const esperar = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function autenticar(email: string, senha: string): Promise<Usuario> {
  await esperar(800);

  const encontrado = USUARIOS_DEMO.find(
    (usuario) => usuario.email === email.trim().toLowerCase() && usuario.senha === senha,
  );
  if (!encontrado) {
    throw new Error('E-mail ou senha incorretos.');
  }

  return { id: encontrado.id, nome: encontrado.nome, email: encontrado.email };
}

export async function salvarSessao(usuario: Usuario): Promise<void> {
  await AsyncStorage.setItem(CHAVE_SESSAO, JSON.stringify(usuario));
}

export async function carregarSessao(): Promise<Usuario | null> {
  const json = await AsyncStorage.getItem(CHAVE_SESSAO);
  return json ? (JSON.parse(json) as Usuario) : null;
}

export async function limparSessao(): Promise<void> {
  await AsyncStorage.removeItem(CHAVE_SESSAO);
}
