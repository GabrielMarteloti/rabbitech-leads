import type { Lead, NovoLead, PaginaDeLeads, StatusLead } from '../types/lead';

const API_URL = 'http://localhost:3001';
const ITENS_POR_PAGINA = 10;

type RespostaApi<T> =
  | { data: T }
  | { error: { code: string; message: string } };

export class ApiError extends Error {
  status: number;
  code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

async function requisitar<T>(caminho: string, opcoes: RequestInit = {}): Promise<T> {
  let resposta: Response;

  try {
    resposta = await fetch(`${API_URL}${caminho}`, opcoes);
  } catch (erro) {
    if (erro instanceof DOMException && erro.name === 'AbortError') {
      throw erro;
    }
    throw new ApiError(0, 'NETWORK_ERROR', 'Não foi possível conectar à API. Verifique se ela está rodando.');
  }

  const corpo = (await resposta.json().catch(() => null)) as RespostaApi<T> | null;

  if (corpo === null) {
    throw new ApiError(resposta.status, 'INVALID_RESPONSE', `Resposta inesperada da API (HTTP ${resposta.status}).`);
  }

  if ('error' in corpo) {
    throw new ApiError(resposta.status, corpo.error.code, corpo.error.message);
  }

  return corpo.data;
}

export function listarLeads(
  pagina: number,
  status: StatusLead | null,
  signal?: AbortSignal,
): Promise<PaginaDeLeads> {
  const parametros = new URLSearchParams({
    page: String(pagina),
    limit: String(ITENS_POR_PAGINA),
  });

  if (status !== null) {
    parametros.set('status', status);
  }

  return requisitar<PaginaDeLeads>(`/leads?${parametros.toString()}`, { signal });
}

export function cadastrarLead(novoLead: NovoLead): Promise<Lead> {
  return requisitar<Lead>('/leads', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(novoLead),
  });
}
