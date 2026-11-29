import type { Lead } from '../types/lead';

interface TabelaLeadsProps {
  leads: Lead[];
  esmaecida: boolean;
}

export function TabelaLeads({ leads, esmaecida }: TabelaLeadsProps) {
  if (leads.length === 0) {
    return <p className="aviso">Nenhum lead encontrado.</p>;
  }

  return (
    <table className={esmaecida ? 'tabela esmaecida' : 'tabela'}>
      <thead>
        <tr>
          <th>Nome</th>
          <th>E-mail</th>
          <th>Telefone</th>
          <th>Origem</th>
          <th>Status</th>
          <th>Criado em</th>
        </tr>
      </thead>
      <tbody>
        {leads.map((lead) => (
          <tr key={lead.id}>
            <td>{lead.nome}</td>
            <td>{lead.email}</td>
            <td>{lead.telefone}</td>
            <td>{lead.origem}</td>
            <td>{lead.status}</td>
            <td>{new Date(lead.criadoEm).toLocaleDateString('pt-BR')}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
