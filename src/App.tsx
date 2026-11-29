import { useState } from 'react';
import { useLeads } from './hooks/useLeads';
import { TabelaLeads } from './components/TabelaLeads';
import { Paginacao } from './components/Paginacao';
import { MensagemErro } from './components/MensagemErro';

function App() {
  const [pagina, setPagina] = useState(1);
  const { dados, carregando, erro, tentarDeNovo } = useLeads(pagina, null);

  return (
    <main>
      <h1>Leads</h1>

      <section aria-busy={carregando}>
        {carregando && <p className="aviso">Carregando leads…</p>}

        {erro !== null && <MensagemErro mensagem={erro} onTentarDeNovo={tentarDeNovo} />}

        {erro === null && dados !== null && (
          <>
            <TabelaLeads leads={dados.items} esmaecida={carregando} />
            <Paginacao
              pagina={pagina}
              totalPaginas={dados.totalPages}
              onMudarPagina={setPagina}
            />
          </>
        )}
      </section>
    </main>
  );
}

export default App;
