import type { Origem } from '../types/lead';

export interface ValoresFormulario {
  nome: string;
  email: string;
  telefone: string;
  origem: Origem | '';
}

export type ErrosFormulario = Partial<Record<keyof ValoresFormulario, string>>;

const FORMATO_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validarLead(valores: ValoresFormulario): ErrosFormulario {
  const erros: ErrosFormulario = {};
  const nome = valores.nome.trim();
  const email = valores.email.trim();

  if (nome === '') {
    erros.nome = 'Informe o nome.';
  } else if (nome.length > 120) {
    erros.nome = 'O nome deve ter no máximo 120 caracteres.';
  }

  if (email === '') {
    erros.email = 'Informe o e-mail.';
  } else if (!FORMATO_EMAIL.test(email)) {
    erros.email = 'Informe um e-mail válido.';
  }

  if (valores.telefone.trim() === '') {
    erros.telefone = 'Informe o telefone.';
  }

  if (valores.origem === '') {
    erros.origem = 'Escolha a origem.';
  }

  return erros;
}
