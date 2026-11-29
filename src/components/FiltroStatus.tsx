import { STATUS, type StatusLead } from '../types/lead';

interface FiltroStatusProps {
  status: StatusLead | null;
  onMudarStatus: (novoStatus: StatusLead | null) => void;
}

export function FiltroStatus({ status, onMudarStatus }: FiltroStatusProps) {
  return (
    <label className="filtro">
      Status:{' '}
      <select
        value={status ?? ''}
        onChange={(evento) => {
          const escolhido = STATUS.find((opcao) => opcao === evento.target.value);
          onMudarStatus(escolhido ?? null);
        }}
      >
        <option value="">Todos</option>
        {STATUS.map((opcao) => (
          <option key={opcao} value={opcao}>
            {opcao}
          </option>
        ))}
      </select>
    </label>
  );
}
