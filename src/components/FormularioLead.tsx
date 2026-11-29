import { useState, type FormEvent } from 'react';
import { cadastrarLead } from '../api/leads';
import { ORIGENS } from '../types/lead';
import { validarLead, type ErrosFormulario, type ValoresFormulario } from '../utils/validarLead';

const VALORES_INICIAIS: ValoresFormulario = { nome: '', email: '', telefone: '', origem: '' };

interface FormularioLeadProps {
  onCadastrado: () => void;
}

export function FormularioLead({ onCadastrado }: FormularioLeadProps) {
  const [valores, setValores] = useState<ValoresFormulario>(VALORES_INICIAIS);
  const [erros, setErros] = useState<ErrosFormulario>({});
  const [erroServidor, setErroServidor] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [sucesso, setSucesso] = useState(false);

  function alterarCampo<K extends keyof ValoresFormulario>(campo: K, valor: ValoresFormulario[K]) {
    setValores((atuais) => ({ ...atuais, [campo]: valor }));
    setErros((atuais) => ({ ...atuais, [campo]: undefined }));
    setSucesso(false);
  }

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErroServidor(null);
    setSucesso(false);

    const errosEncontrados = validarLead(valores);
    const { origem } = valores;
    if (Object.keys(errosEncontrados).length > 0 || origem === '') {
      setErros(errosEncontrados);
      return;
    }

    setEnviando(true);
    try {
      await cadastrarLead({
        nome: valores.nome.trim(),
        email: valores.email.trim(),
        telefone: valores.telefone.trim(),
        origem,
      });
      setValores(VALORES_INICIAIS);
      setSucesso(true);
      onCadastrado();
    } catch (erro: unknown) {
      setErroServidor(erro instanceof Error ? erro.message : 'Erro inesperado ao cadastrar.');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      <h2>Novo lead</h2>

      <label>
        Nome
        <input
          value={valores.nome}
          onChange={(e) => alterarCampo('nome', e.target.value)}
          aria-invalid={erros.nome !== undefined}
        />
        {erros.nome && <span className="erro-campo">{erros.nome}</span>}
      </label>

      <label>
        E-mail
        <input
          type="email"
          value={valores.email}
          onChange={(e) => alterarCampo('email', e.target.value)}
          aria-invalid={erros.email !== undefined}
        />
        {erros.email && <span className="erro-campo">{erros.email}</span>}
      </label>

      <label>
        Telefone
        <input
          type="tel"
          value={valores.telefone}
          onChange={(e) => alterarCampo('telefone', e.target.value)}
          aria-invalid={erros.telefone !== undefined}
        />
        {erros.telefone && <span className="erro-campo">{erros.telefone}</span>}
      </label>

      <label>
        Origem
        <select
          value={valores.origem}
          onChange={(e) =>
            alterarCampo('origem', ORIGENS.find((opcao) => opcao === e.target.value) ?? '')
          }
          aria-invalid={erros.origem !== undefined}
        >
          <option value="">Selecione…</option>
          {ORIGENS.map((opcao) => (
            <option key={opcao} value={opcao}>
              {opcao}
            </option>
          ))}
        </select>
        {erros.origem && <span className="erro-campo">{erros.origem}</span>}
      </label>

      {erroServidor !== null && (
        <p className="erro" role="alert">
          {erroServidor}
        </p>
      )}
      {sucesso && <p className="sucesso">Lead cadastrado com sucesso!</p>}

      <button type="submit" disabled={enviando}>
        {enviando ? 'Cadastrando…' : 'Cadastrar'}
      </button>
    </form>
  );
}
