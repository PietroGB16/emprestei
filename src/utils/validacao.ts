import { brParaISO, hojeISO } from './datas';

const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ErrosLogin = {
  email?: string;
  senha?: string;
};

export type ErrosEmprestimo = {
  item?: string;
  pessoa?: string;
  data?: string;
};

export function validarLogin(email: string, senha: string): ErrosLogin {
  const erros: ErrosLogin = {};

  if (!email.trim()) erros.email = 'Informe o e-mail.';
  else if (!EMAIL_VALIDO.test(email.trim())) erros.email = 'Digite um e-mail válido.';

  if (!senha) erros.senha = 'Informe a senha.';
  else if (senha.length < 6) erros.senha = 'A senha tem pelo menos 6 caracteres.';

  return erros;
}

export function validarEmprestimo(item: string, pessoa: string, data: string): ErrosEmprestimo {
  const erros: ErrosEmprestimo = {};

  if (!item.trim()) erros.item = 'Diga o que foi emprestado.';
  if (!pessoa.trim()) erros.pessoa = 'Diga para quem você emprestou.';

  const dataISO = brParaISO(data);
  if (!dataISO) erros.data = 'Digite uma data válida no formato DD/MM/AAAA.';
  else if (dataISO > hojeISO()) erros.data = 'A data não pode estar no futuro.';

  return erros;
}

export function temErros(erros: Record<string, string | undefined>): boolean {
  return Object.values(erros).some(Boolean);
}
