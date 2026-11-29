export type Origem = 'Site' | 'Indicação' | 'Evento';
export type StatusLead = 'Novo' | 'Em contato' | 'Convertido';

export interface Lead {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  origem: Origem;
  status: StatusLead;
  criadoEm: string;
}

export interface PaginaDeLeads {
  items: Lead[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface NovoLead {
  nome: string;
  email: string;
  telefone: string;
  origem: Origem;
}

export const ORIGENS: Origem[] = ['Site', 'Indicação', 'Evento'];
export const STATUS: StatusLead[] = ['Novo', 'Em contato', 'Convertido'];
