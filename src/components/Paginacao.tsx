interface PaginacaoProps {
  pagina: number;
  totalPaginas: number;
  totalLeads: number;
  onMudarPagina: (novaPagina: number) => void;
}

export function Paginacao({ pagina, totalPaginas, totalLeads, onMudarPagina }: PaginacaoProps) {
  return (
    <nav className="paginacao" aria-label="Paginação">
      <button type="button" onClick={() => onMudarPagina(pagina - 1)} disabled={pagina <= 1}>
        Anterior
      </button>
      <span>
        Página {pagina} de {totalPaginas} · {totalLeads} leads
      </span>
      <button
        type="button"
        onClick={() => onMudarPagina(pagina + 1)}
        disabled={pagina >= totalPaginas}
      >
        Próxima
      </button>
    </nav>
  );
}
