import { useEffect, useState } from 'react';
import { listarLeads } from '../api/leads';
import type { PaginaDeLeads, StatusLead } from '../types/lead';

interface RequisicaoConcluida {
  chave: string;
  erro: string | null;
}

export function useLeads(pagina: number, status: StatusLead | null) {
  const [dados, setDados] = useState<PaginaDeLeads | null>(null);
  const [concluida, setConcluida] = useState<RequisicaoConcluida | null>(null);
  const [tentativa, setTentativa] = useState(0);

  const chave = `${pagina}|${status ?? 'todos'}|${tentativa}`;

  useEffect(() => {
    const controle = new AbortController();

    listarLeads(pagina, status, controle.signal)
      .then((resultado) => {
        if (controle.signal.aborted) return;
        setDados(resultado);
        setConcluida({ chave, erro: null });
      })
      .catch((e: unknown) => {
        if (controle.signal.aborted) return;
        const mensagem = e instanceof Error ? e.message : 'Erro inesperado.';
        setConcluida({ chave, erro: mensagem });
      });

    return () => controle.abort();
  }, [chave, pagina, status]);

  const carregando = concluida?.chave !== chave;
  const erro = concluida !== null && concluida.chave === chave ? concluida.erro : null;

  function tentarDeNovo() {
    setTentativa((atual) => atual + 1);
  }

  return { dados, carregando, erro, tentarDeNovo };
}
