import { useState } from 'react';
import { useLeads } from './hooks/useLeads';
import { FiltroStatus } from './components/FiltroStatus';
import { FormularioLead } from './components/FormularioLead';
import { TabelaLeads } from './components/TabelaLeads';
import { Paginacao } from './components/Paginacao';
import { MensagemErro } from './components/MensagemErro';
import type { StatusLead } from './types/lead';

function App() {
  const [pagina, setPagina] = useState(1);
  const [status, setStatus] = useState<StatusLead | null>(null);
  const { dados, carregando, erro, tentarDeNovo } = useLeads(pagina, status);

  function mudarStatus(novoStatus: StatusLead | null) {
    setStatus(novoStatus);
    setPagina(1);
  }

  function aoCadastrar() {
    setPagina(1);
    tentarDeNovo();
  }

  return (
    <main>
      <h1>Leads</h1>

      <FormularioLead onCadastrado={aoCadastrar} />

      <FiltroStatus status={status} onMudarStatus={mudarStatus} />

      <section aria-busy={carregando}>
        {carregando && <p className="aviso">Carregando leads…</p>}

        {erro !== null && <MensagemErro mensagem={erro} onTentarDeNovo={tentarDeNovo} />}

        {erro === null && dados !== null && (
          <>
            <TabelaLeads leads={dados.items} esmaecida={carregando} />
            <Paginacao
              pagina={pagina}
              totalPaginas={dados.totalPages}
              totalLeads={dados.total}
              onMudarPagina={setPagina}
            />
          </>
        )}
      </section>
    </main>
  );
}

export default App;
